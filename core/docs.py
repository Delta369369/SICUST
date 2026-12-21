import secrets, io, sqlite3, tempfile, textwrap, os
from datetime import timedelta
from django.utils.timezone import localtime
from django.db.models import Q
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import ImageReader
from .models import Stay, Unit, Report, settings, unpack

MEALS = ["Café da manhã", "Almoço", "Jantar"]


def author(user):
    return user.first_name + " / " + user.username


def report(start, end, mode="Diário", sid=None):
    buf = io.BytesIO()
    pdf = Canvas(buf, pagesize=(595, 842))
    y = 0
    page = 0
    unit = Unit.objects.get(pk=1)
    stamp = localtime().strftime("%d/%m/%Y %H:%M")

    def space(h):
        nonlocal y, page
        if y < h + 45:
            if page:
                pdf.showPage()
            page += 1
            pdf.setFillColorRGB(0.04, 0.13, 0.22)
            pdf.rect(0, 760, 595, 82, fill=1, stroke=0)
            pdf.setFillColorRGB(1, 1, 1)
            pdf.setFont("Helvetica-Bold", 14)
            pdf.drawString(32, 808, "SICUST  /  " + mode)
            pdf.setFont("Helvetica", 10)
            pdf.drawString(32, 785, unit.name[:70])
            pdf.drawRightString(563, 785, f"{start:%d/%m/%Y} a {end:%d/%m/%Y}")
            pdf.setFillColorRGB(0.07, 0.17, 0.25)
            pdf.drawString(
                32,
                22,
                "Restrito  |  Gerado em " + stamp + " (MT)  |  Página " + str(page),
            )
            y = 735

    def line(s, bold=False):
        nonlocal y
        for part in textwrap.wrap(s, 74 if bold else 85):
            space(18)
            pdf.setFont("Helvetica-Bold" if bold else "Helvetica", 10)
            pdf.drawString(32, y, part)
            y -= 15

    line(
        "Registros do plantão. Verificar pendências e anexos antes do encaminhamento.",
        True,
    )
    count = 0
    stays = Stay.objects.filter(start__date__lte=end).filter(
        Q(end=None) | Q(end__date__gte=start)
    )
    if sid:
        stays = stays.filter(pk=sid)
    for stay in stays:
        info = unpack(stay.info)
        rows = (
            stay.events.filter(at__date__range=(start, end), changes=None)
            .select_related("author")
            .order_by("at")
        )
        if mode == "Refeições":
            rows = rows.filter(kind__in=MEALS)
        if mode in ["Fotográfico", "Individual"]:
            rows = rows.filter(image__isnull=False)
        if not rows.exists() and mode in ["Fotográfico", "Individual", "Refeições"]:
            continue
        space(95)
        y -= 10
        line(
            f"#{stay.pk}   {info['nome']}  |  Cela {info['cela']}  |  {info['procedimento']}",
            True,
        )
        stop = (
            localtime(stay.end).strftime("%d/%m/%Y %H:%M")
            if stay.end and localtime(stay.end).date() <= end
            else "sem saída até o corte"
        )
        line(f"Entrada {localtime(stay.start):%d/%m/%Y %H:%M}   |   Saída: {stop}")
        if mode in ["Cumprimento", "Diário"]:
            counts = {
                k: 0
                for k in MEALS
                + [
                    "Água potável",
                    "Kit de higiene",
                    "Colchão",
                    "Higienização da cela",
                    "Solicitação SEJUS",
                ]
            }
            unresolved = []
            for ev in rows.defer("image").iterator():
                status = unpack(ev.payload)["resultado"]
                kind = "Colchão" if ev.kind == "Colchão, lençol e cobertor" else ev.kind
                if status in ("Recebeu", "Confirmado") and kind in counts:
                    counts[kind] += 1
                if status in [
                    "Pendente",
                    "Impedimento",
                    "Recusado",
                    "Recusou",
                    "Vai pagar Fiança",
                ]:
                    unresolved.append(f"{ev.kind} ({status})")
            line(
                "Confirmações no período: "
                + ", ".join(f"{k}: {n}" for k, n in counts.items())
            )
            if unresolved:
                line("Ocorrências a conferir: " + ", ".join(unresolved), True)
            if mode == "Cumprimento":
                line(
                    "A ausência de lançamento não demonstra descumprimento. Conferir horários, permanência e documentos de apoio."
                )
        for e in rows.iterator(chunk_size=4):
            count += 1
            p = unpack(e.payload)
            space(220 if e.image else 60)
            line(
                f"#{e.pk}  {localtime(e.at):%d/%m %H:%M}  {e.kind}  |  {author(e.author)}",
                True,
            )
            line(" · ".join(str(x) for k, x in p.items() if x and k != "cadastro"))
            if e.image:
                space(158)
                pdf.drawImage(
                    ImageReader(io.BytesIO(settings.CIPHER.decrypt(bytes(e.image)))),
                    32,
                    y - 130,
                    240,
                    130,
                    preserveAspectRatio=True,
                    anchor="w",
                )
                y -= 144
                line(
                    f"Custódia #{stay.pk}  |  Evento #{e.pk}  |  Registro {localtime(e.created):%d/%m/%Y %H:%M}"
                )
        y -= 8
    line("Total de eventos no recorte: " + str(count), True)
    pdf.save()
    return buf.getvalue()


def backup():
    root = settings.DATA / "backups"
    root.mkdir(exist_ok=True)
    target = root / localtime().strftime("%Y%m%d-%H%M%S-%f.bak")
    with tempfile.TemporaryDirectory(dir=settings.DATA) as d:
        from contextlib import closing
        from django.db import connection

        connection.ensure_connection()
        with closing(sqlite3.connect(d + "/db")) as dest:
            connection.connection.backup(dest, pages=128)
        tmp = target.with_suffix(".tmp")
        with open(d + "/db", "rb") as src, tmp.open("wb") as out:
            marker = secrets.token_bytes(16)
            index = 0
            while chunk := src.read(1024 * 1024):
                out.write(
                    settings.CIPHER.encrypt(marker + index.to_bytes(8) + chunk) + b"\n"
                )
                index += 1
            out.write(settings.CIPHER.encrypt(marker + index.to_bytes(8)) + b"\n")
        os.replace(tmp, target)
    return target


def daily():
    now = localtime()
    day = now.date()
    for date in [day - timedelta(days=1), day]:
        if date == day and now.strftime("%H:%M") < Unit.objects.get(pk=1).cutoff:
            continue
        if (
            not Report.objects.filter(day=date).exists()
            and Stay.objects.filter(start__date__lte=date).exists()
        ):
            Report.objects.get_or_create(
                day=date,
                defaults={"content": settings.CIPHER.encrypt(report(date, date))},
            )
    copies = list((settings.DATA / "backups").glob(now.strftime("%Y%m%d-*.bak")))
    cutoff = Unit.objects.get(pk=1).cutoff.replace(":", "")
    if not copies or (
        now.strftime("%H%M") >= cutoff
        and not any(p.name[9:13] >= cutoff for p in copies)
    ):
        backup()
