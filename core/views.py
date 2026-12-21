import re, io, uuid, secrets, json
from datetime import datetime, date
from django.http import JsonResponse, HttpResponse
from django.urls import path
from django.middleware.csrf import get_token
from django.views.decorators.cache import never_cache
from django.utils import timezone as tz
from django.core.exceptions import ValidationError
from django.core.cache import cache
from django.contrib.auth import authenticate, login, logout, update_session_auth_hash
from django.contrib.auth.password_validation import validate_password
from django.db import transaction, IntegrityError
from django.db.models import BooleanField, Case, When, Value
from PIL import Image, ImageOps
import pillow_heif
from .models import (
    Audit,
    Stay,
    Profile,
    User,
    Event,
    Report,
    Unit,
    settings,
    pack,
    unpack,
    models,
)
from .docs import MEALS, report, backup, author

pillow_heif.register_heif_opener()
ROLES = ["Policial", "Delegado", "Administrador"]
KINDS = MEALS + [
    "Água potável",
    "Kit de higiene",
    "Colchão",
    "Banho",
    "Higienização da cela",
    "Atendimento médico",
    "Audiência de custódia",
    "Solicitação SEJUS",
    "Intercorrência",
    "Relatório",
    "Transferência",
    "Saída",
]
REGIMES = ["FLAGRANTE", "MANDADO PRISÃO"]
RESULTS = ["Recebeu", "Recusou", "Vai pagar Fiança"]
CLOSING = {"Transferência", "Saída"}
LOGIN_PATTERN = r"[A-Za-z0-9.-]{2,32}|[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"


def check(condition, msg="Operação não autorizada."):
    if not condition:
        raise ValueError(msg)


def audit(r, msg):
    Audit.objects.create(
        actor=(r.user.username if r.user.is_authenticated else "-")
        + " @ "
        + r.META.get("REMOTE_ADDR", ""),
        action=msg,
    )


def photo(f):
    if not f:
        return None
    try:
        with Image.open(f, formats=["JPEG", "PNG", "WEBP", "HEIF"]) as src:
            check(src.width * src.height <= 25000000)
            src.thumbnail((1800, 1800))
            im = ImageOps.exif_transpose(src).convert("RGB")
            buf = io.BytesIO()
            im.save(buf, "JPEG", quality=87)
            return settings.CIPHER.encrypt(buf.getvalue())
    except Exception:
        raise ValueError("Imagem inválida ou acima de 25 megapixels.")


def stamp(s):
    dt = tz.make_aware(datetime.strptime(s, "%Y-%m-%dT%H:%M"))
    check(dt <= tz.now() and dt.year >= 2000, "Confira a data e hora do evento (MT).")
    return dt


def record(r):
    d = r.POST
    token = uuid.UUID(d["token"])
    img = photo(r.FILES.get("foto"))
    with transaction.atomic():
        prior = Event.objects.filter(token=token).first()
        if prior:
            check(prior.author == r.user)
            return {"id": prior.stay_id}
        at = stamp(d["at"])
        kind = d["kind"]
        p = {
            k: d.get(k, "").strip()
            for k in ["resultado", "detalhes", "quantidade", "motivo"]
        }
        check(max(map(len, p.values())) <= 900, "Texto muito longo.")
        old = None
        if d.get("old"):
            check(
                r.user.profile.role in ROLES[1:] and len(p["motivo"]) >= 5,
                "Informe a justificativa.",
            )
            old = Event.objects.get(pk=int(d["old"]), changes=None)
            check(old.kind == kind and str(old.stay_id) == d["id"])
            if not img:
                img = old.image
        if kind == "Entrada":
            p["resultado"] = "Recebeu"
            info = {
                k: d[k].strip()
                for k in ["nome", "cela", "procedimento", "sexo", "regime"]
            }
            check(all(0 < len(v) <= 100 for v in info.values()), "Preencha o cadastro.")
            check(info["regime"] in REGIMES, "Selecione a situação do recebimento.")
            p["cadastro"] = json.dumps(info, ensure_ascii=False)
            if old:
                stay = old.stay
                check(
                    not stay.events.filter(changes=None, at__lt=at)
                    .exclude(pk=old.pk)
                    .exists(),
                    "Entrada posterior a outro evento.",
                )
                stay.info = pack(info)
                stay.start = at
                stay.save()
            else:
                stay = Stay.objects.create(info=pack(info), start=at)
        else:
            check(
                (kind in KINDS or kind == "Foto de identificação" or old is not None)
                and p["resultado"] in RESULTS
            )
            if kind == "Foto de identificação":
                check(img is not None, "Selecione uma foto de identificação.")
                check(p["resultado"] == "Recebeu")
            if kind == "Água potável":
                check(
                    p["quantidade"],
                    "Informe a quantidade ou a verificação de disponibilidade.",
                )
            stay = Stay.objects.get(pk=int(d["id"]))
            check(not stay.end or old, "Custódia já encerrada.")
            check(at >= stay.start, "Evento anterior à entrada.")
            # Only a completed handoff ends custody. Refusals and bail intentions are events.
            completed = p["resultado"] == "Recebeu"
            if kind in CLOSING and old:
                was_closed = unpack(old.payload)["resultado"] in (
                    "Confirmado",
                    "Recebeu",
                )
                check(
                    was_closed == completed,
                    "Não altere o encerramento por retificação.",
                )
            if kind in CLOSING and completed:
                check(
                    p["detalhes"],
                    "Indique destino ou fundamento da saída e confirme.",
                )
                check(
                    not stay.events.filter(changes=None, at__gt=at)
                    .exclude(pk=old.pk if old else 0)
                    .exists(),
                    "Há evento posterior à saída.",
                )
                stay.end = at
                stay.save()
            else:
                check(not stay.end or at <= stay.end, "Evento posterior à saída.")
            if (
                not completed
                or (kind in MEALS and not img)
                or kind in {"Solicitação SEJUS", "Intercorrência", "Relatório"}
            ):
                check(p["detalhes"], "Informe detalhes, protocolo ou justificativa.")
        e = Event.objects.create(
            stay=stay,
            author=r.user,
            kind=kind,
            at=at,
            payload=pack(p),
            image=img,
            token=token,
            replaces=old,
        )
        audit(
            r,
            f"{kind} #{e.pk} · custódia {stay.pk}"
            + (f" · retifica #{old.pk}" if old else ""),
        )
        return {"id": stay.pk}


def describe(stay):
    return dict(id=stay.pk, start=stay.start, end=stay.end, **unpack(stay.info))


def dispatch(r):
    d = r.POST
    op = d["op"]
    if op == "login":
        key = "try:" + r.META.get("REMOTE_ADDR", "")
        check(cache.get(key, 0) < 8, "Aguarde cinco minutos e tente novamente.")
        u = authenticate(r, username=d["user"].strip(), password=d["password"])
        if not u:
            cache.set(key, cache.get(key, 0) + 1, 300)
            audit(r, "Falha de acesso")
            raise ValueError("Credenciais inválidas ou acesso suspenso.")
        login(r, u)
        audit(r, "Acesso")
        return {"reload": True}
    u = r.user
    if not u.is_authenticated or d.get("actor") != u.username:
        return {"expired": True}
    if op == "logout":
        audit(r, "Encerramento")
        logout(r)
        return {"reload": True}
    profile = u.profile
    if op == "password":
        check(
            u.check_password(d["current"]) and d["password"] != d["current"],
            "Confira a senha atual e escolha outra senha.",
        )
        validate_password(d["password"], u)
        with transaction.atomic():
            u.set_password(d["password"])
            u.save()
            profile.temporary = False
            profile.save()
            update_session_auth_hash(r, u)
            audit(r, "Senha alterada")
        return {"reload": True}
    check(not profile.temporary)
    role = profile.role
    if op == "touch":
        r.session.modified = True
        return {}
    if op == "state":
        unit = Unit.objects.get(pk=1)
        rows = []
        for s in Stay.objects.filter(end=None).order_by("start"):
            rows.append(
                dict(
                    **describe(s),
                    events=[
                        dict(
                            id=e.pk,
                            kind=e.kind,
                            at=e.at,
                            photo=e.has_image,
                            result=unpack(e.payload)["resultado"],
                        )
                        for e in s.events.filter(changes=None)
                        .defer("image")
                        .annotate(
                            has_image=Case(
                                When(image__isnull=True, then=Value(False)),
                                default=Value(True),
                                output_field=BooleanField(),
                            )
                        )
                        .order_by("-at", "-id")
                    ],
                )
            )
        return dict(
            rows=rows,
            unit=unit.name,
            cutoff=unit.cutoff,
            now=tz.now(),
            reports=list(
                Report.objects.order_by("-day").values_list("day", flat=True)[:60]
            ),
            health=cache.get("maintenance", ""),
        )
    if op == "record":
        return record(r)
    if op == "history":
        audit(r, "Consulta à ficha #" + str(int(d["id"])))
        s = Stay.objects.get(pk=int(d["id"]))
        return dict(
            **describe(s),
            events=[
                dict(
                    id=e.pk,
                    at=e.at,
                    created=e.created,
                    kind=e.kind,
                    by=author(e.author),
                    photo=e.has_image,
                    old=e.replaces_id,
                    **unpack(e.payload),
                )
                for e in s.events.select_related("author")
                .defer("image")
                .annotate(
                    has_image=Case(
                        When(image__isnull=True, then=Value(False)),
                        default=Value(True),
                        output_field=BooleanField(),
                    )
                )
                .order_by("-at", "-id")
            ],
        )
    if op == "archive":
        return {
            "rows": [
                describe(s)
                for s in Stay.objects.filter(end__isnull=False).order_by("-end")
                if d.get("q", "").casefold() in unpack(s.info)["nome"].casefold()
            ][:150]
        }
    if op == "audit":
        check(role in ROLES[1:])
        return {"rows": list(Audit.objects.order_by("-pk").values()[:300])}
    if op == "image":
        e = Event.objects.get(pk=int(d["id"]), image__isnull=False)
        audit(r, f"Consulta à foto #{e.pk}")
        return HttpResponse(
            settings.CIPHER.decrypt(bytes(e.image)), content_type="image/jpeg"
        )
    if op == "pdf":
        mode = d["mode"]
        start, end = date.fromisoformat(d["start"]), date.fromisoformat(d["end"])
        check(
            start <= end and (end - start).days <= 366,
            "Confira o período (até um ano).",
        )
        check(
            mode
            in [
                "Diário",
                "Individual",
                "Fotográfico",
                "Refeições",
                "Cumprimento",
                "Arquivo",
            ]
        )
        if mode == "Arquivo":
            content = settings.CIPHER.decrypt(
                bytes(Report.objects.get(day=start).content)
            )
        else:
            content = report(
                start, end, mode, int(d["id"]) if mode == "Individual" else None
            )
        audit(r, f"PDF {mode} {start} a {end}")
        return HttpResponse(content, content_type="application/pdf")
    check(role == ROLES[2])
    if op == "users":
        return {
            "rows": [
                dict(id=x.pk, name=author(x), role=x.profile.role, active=x.is_active)
                for x in User.objects.all()
            ]
        }
    if op == "backup":
        name = backup().name
        audit(r, "Backup " + name)
        return {"name": name}
    if op == "config":
        datetime.strptime(d["cutoff"], "%H:%M")
        check(0 < len(d["name"].strip()) <= 80)
        Unit.objects.filter(pk=1).update(name=d["name"].strip(), cutoff=d["cutoff"])
        audit(r, "Configuração da unidade alterada")
        return {}
    with transaction.atomic():
        if op == "create":
            check(
                re.fullmatch(LOGIN_PATTERN, d["user"])
                and len(d["user"]) <= 150
                and d["role"] in ROLES
                and 0 < len(d["name"].strip()) <= 80,
                "Confira nome, matrícula e perfil.",
            )
            target = User.objects.create(
                username=d["user"], first_name=d["name"].strip()
            )
            Profile.objects.create(user=target, role=d["role"])
        else:
            target = User.objects.get(pk=int(d["id"]))
            check(target != u)
        if op == "toggle":
            target.is_active = not target.is_active
            if not target.is_active:
                target.set_unusable_password()
        else:
            check(op in ["create", "reset"])
        temp = ""
        if target.is_active:
            temp = secrets.token_urlsafe(14)
            target.set_password(temp)
            target.profile.temporary = True
            target.profile.save()
        target.save()
        audit(r, op + " · " + target.username)
        return {"temp": temp}


@never_cache
def api(r):
    if r.method != "POST":
        return HttpResponse(status=405)
    try:
        out = dispatch(r)
        return out if isinstance(out, HttpResponse) else JsonResponse(out)
    except ValidationError as e:
        return JsonResponse({"error": " ".join(e.messages)})
    except IntegrityError:
        return JsonResponse(
            {"error": "Registro duplicado ou conflito. Confira o histórico."}
        )
    except (ValueError, KeyError, models.ObjectDoesNotExist) as e:
        return JsonResponse(
            {
                "error": (
                    str(e)
                    if isinstance(e, ValueError) and not str(e).isascii()
                    else "Confira os dados e tente novamente."
                )
            }
        )


@never_cache
def home(r):
    u = r.user
    state = {
        "actor": u.username if u.is_authenticated else "",
        "csrf": get_token(r),
        "user": author(u) if u.is_authenticated else "",
        "role": u.profile.role if u.is_authenticated else "",
        "temp": u.profile.temporary if u.is_authenticated else False,
        "kinds": KINDS,
        "results": RESULTS,
        "regimes": REGIMES,
    }
    nonce = secrets.token_urlsafe()
    html = (
        (settings.BASE / "index.html")
        .read_text(encoding="utf-8-sig")
        .replace("NONCE", nonce)
        .replace("BOOT", json.dumps(state).replace("<", r"\u003c"))
    )
    res = HttpResponse(html)
    res["Content-Security-Policy"] = (
        f"default-src 'none'; font-src 'self'; script-src 'nonce-{nonce}'; style-src 'self' 'unsafe-inline'; img-src 'self' blob:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"
    )
    res["Permissions-Policy"] = "microphone=(), geolocation=()"
    return res


@never_cache
def asset(r):
    return HttpResponse(
        (settings.BASE / "ui.js").read_bytes(), content_type="text/javascript"
    )


def static_file(r, name, mime):
    return HttpResponse(
        (settings.BASE / "assets" / name).read_bytes(), content_type=mime
    )


urlpatterns = [
    path(
        "assets/central-ferramentas.webp",
        static_file,
        {"name": "central-ferramentas.webp", "mime": "image/webp"},
    ),
    path("assets/painel.css", static_file, {"name": "painel.css", "mime": "text/css"}),
    path(
        "assets/inter.woff2", static_file, {"name": "inter.woff2", "mime": "font/woff2"}
    ),
    path("", home),
    path("api", api),
    path("ui.js", asset),
    path("favicon.ico", lambda r: HttpResponse(status=204)),
]
