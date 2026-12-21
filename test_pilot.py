"""Executar apenas como script. Usa dados e certificados descartáveis."""

import os, sys, tempfile, secrets, uuid, sqlite3
from pathlib import Path
from datetime import datetime, timezone, timedelta
from urllib.request import urlopen
import subprocess, time, ssl
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa


def tls(root):
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(x509.NameOID.COMMON_NAME, "localhost")])
    now = datetime.now(timezone.utc)
    cert = (
        x509.CertificateBuilder()
        .subject_name(name)
        .issuer_name(name)
        .public_key(key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(now - timedelta(minutes=2))
        .not_valid_after(now + timedelta(hours=1))
        .add_extension(
            x509.SubjectAlternativeName([x509.DNSName("localhost")]), critical=False
        )
        .sign(key, hashes.SHA256())
    )
    (root / "key.pem").write_bytes(
        key.private_bytes(
            serialization.Encoding.PEM,
            serialization.PrivateFormat.TraditionalOpenSSL,
            serialization.NoEncryption(),
        )
    )
    (root / "cert.pem").write_bytes(cert.public_bytes(serialization.Encoding.PEM))
    ctx = ssl.create_default_context(cafile=str(root / "cert.pem"))
    proc = subprocess.Popen(
        [sys.executable, "run.py"],
        env={
            **os.environ,
            "SICUST_HOST": "localhost",
            "SICUST_PORT": "18967",
            "SICUST_NO_BROWSER": "1",
        },
    )
    try:
        for i in range(15):
            if proc.poll() != None:
                raise RuntimeError("Servidor indisponível")
            try:
                with urlopen("https://localhost:18967/", context=ctx, timeout=3) as r:
                    assert r.status == 200 and "Secure" in r.headers.get(
                        "Set-Cookie", ""
                    )
                break
            except OSError:
                if i == 14:
                    raise
                time.sleep(0.3)
    finally:
        proc.terminate()
        proc.wait()


def test(root):
    os.environ.update(SICUST_DATA=str(root), SICUST_HOST="127.0.0.1")
    import run
    from core.models import User, Profile, Stay, Event, Report, unpack
    from core.docs import backup, daily
    from restore import restore
    from django.test import Client
    from django.db import connections
    from django.utils.timezone import localtime
    from django.core.files.uploadedfile import SimpleUploadedFile

    try:
        run.call_command("migrate", verbosity=0)
        pw = secrets.token_urlsafe(18)
        u = User.objects.create_user("admin", password=pw)
        Profile.objects.create(user=u, role="Administrador", temporary=False)
        run.setup()
        c = Client(HTTP_HOST="127.0.0.1")

        def api(op, actor="admin", **kw):
            return c.post("/api", dict(op=op, actor=actor, **kw)).json()

        assert api("state")["expired"]
        assert api("login", user="admin", password=pw)["reload"]
        temp = api("create", user="ipc", name="Teste", role="Policial")["temp"]
        token = uuid.uuid4()
        at = (localtime() - timedelta(hours=28)).strftime("%Y-%m-%dT%H:%M")
        data = dict(
            kind="Entrada",
            nome="Pessoa teste",
            procedimento="APFD",
            cela="1",
            sexo="Outro",
            regime="FLAGRANTE",
            at=at,
            token=token,
        )
        for invalid in ["Provisório", "Condenado", "A confirmar", ""]:
            assert "error" in api(
                "record", **{**data, "regime": invalid, "token": uuid.uuid4()}
            )
        sid = api("record", **data)["id"]
        assert api("record", **data)["id"] == sid and Stay.objects.count() == 1
        original = Event.objects.get()
        data.update(
            old=original.pk,
            id=sid,
            token=uuid.uuid4(),
            motivo="Corrigir nome",
            nome="Alterado",
            regime="MANDADO PRISÃO",
        )
        assert api("record", **data)["id"] == sid
        assert "Pessoa teste" in unpack(original.payload)["cadastro"]
        api("logout")
        api("login", user="ipc", password=temp)
        assert "error" in api("state", "ipc")
        assert api("password", "ipc", current=temp, password=secrets.token_urlsafe(18))[
            "reload"
        ]
        for op in ["users", "backup", "audit", "config"]:
            assert "error" in api(op, "ipc")
        assert "error" in api(
            "record",
            "ipc",
            **{**data, "token": uuid.uuid4(), "old": Event.objects.last().pk},
        )
        entry = dict(id=sid, at=at, resultado="Recebeu", detalhes="Teste")
        for kind in ["Sem vaga", "Vaga concedida", "Decisão judicial"]:
            assert "error" in api(
                "record", "ipc", **entry, kind=kind, token=uuid.uuid4()
            )
        for result in ["Confirmado", "Pendente", "Impedimento", "Recusado"]:
            assert "error" in api(
                "record",
                "ipc",
                **{**entry, "resultado": result},
                kind="Banho",
                token=uuid.uuid4(),
            )
        for result in ["Recusou", "Vai pagar Fiança"]:
            for kind in ["Saída", "Transferência"]:
                assert (
                    api(
                        "record",
                        "ipc",
                        **{**entry, "resultado": result},
                        kind=kind,
                        token=uuid.uuid4(),
                    )["id"]
                    == sid
                )
                assert Stay.objects.get(pk=sid).end is None
        assert "error" in api(
            "record",
            "ipc",
            **entry,
            kind="Jantar",
            token=uuid.uuid4(),
            foto=SimpleUploadedFile("x.jpg", b"invalid"),
        )
        assert (
            api("record", "ipc", **entry, kind="Saída", token=uuid.uuid4())["id"] == sid
        )
        assert "error" in api(
            "record", "ipc", **entry, kind="Almoço", token=uuid.uuid4()
        )
        daily()
        assert Report.objects.exists()
        path = backup()
        restore(path, root / "restored")
        db = sqlite3.connect(root / "restored/plantao.sqlite")
        assert db.execute("SELECT count(*) FROM core_event").fetchone()[0] == 7
        assert not db.execute("SELECT count(*) FROM django_session").fetchone()[0]
        db.close()
        print(
            "OK: acesso, perfis, senha, correção, imagem, saída, PDF diário e restauração"
        )
    finally:
        connections.close_all()
    tls(root)
    print("OK: HTTPS local e cookie seguro")


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        test(Path(tmp))
