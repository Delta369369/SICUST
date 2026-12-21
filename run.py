import os, threading, webbrowser, getpass, time, logging, re, socket, ssl

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "settings")
from django.core.wsgi import get_wsgi_application

app = get_wsgi_application()
from django.core.management import call_command
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.cache import cache
from django.db import close_old_connections
from core.models import User, Profile, Unit, settings
from core.docs import daily
from core.views import LOGIN_PATTERN
from cheroot.wsgi import Server
from cheroot.ssl.builtin import BuiltinSSLAdapter


def maintain():
    while True:
        try:
            daily()
            call_command("clearsessions", verbosity=0)
            cache.delete("maintenance")
        except Exception:
            logging.exception("Falha na rotina diária")
            cache.set(
                "maintenance",
                "Falha no PDF ou backup automático. Verifique o servidor.",
                None,
            )
        finally:
            close_old_connections()
        time.sleep(60)


def setup():
    call_command("migrate", interactive=False, verbosity=0)
    Unit.objects.get_or_create(pk=1)
    if not User.objects.exists():
        print("Primeiro acesso • Cadastre o administrador local")
        while True:
            user = input("E-mail ou matrícula: ").strip()
            name = input("Nome funcional: ").strip()
            if (
                len(user) <= 150
                and re.fullmatch(LOGIN_PATTERN, user)
                and 0 < len(name) <= 80
            ):
                break
            print("Confira o e-mail ou matrícula e o nome.")
        u = User(username=user, first_name=name)
        while True:
            pwd = getpass.getpass("Senha pessoal (mínimo 12 caracteres): ")
            try:
                validate_password(pwd, u)
            except ValidationError as e:
                print(*e.messages)
                continue
            if pwd == getpass.getpass("Repita a senha: "):
                break
        from django.db import transaction

        with transaction.atomic():
            u.set_password(pwd)
            u.save()
            Profile.objects.create(user=u, role="Administrador", temporary=False)


if __name__ == "__main__":
    setup()
    host = settings.HOST
    port = int(os.getenv("SICUST_PORT", "8443"))
    address = socket.gethostbyname(host)
    if address == "0.0.0.0":
        raise ValueError("Informe o endereço específico do servidor.")
    server = Server((address, port), app, numthreads=6)
    server.max_request_body_size = 14000000
    server.max_request_header_size = 32768
    if settings.TLS:
        adapter = BuiltinSSLAdapter(
            str(settings.DATA / "cert.pem"), str(settings.DATA / "key.pem")
        )
        adapter.context.minimum_version = ssl.TLSVersion.TLSv1_2
        server.ssl_adapter = adapter
    url = ("https" if settings.TLS else "http") + f"://{host}:{port}/"
    print("SICUST", url, "| Dados:", settings.DATA, flush=True)
    server.prepare()
    threading.Thread(target=maintain, daemon=True).start()
    if not os.getenv("SICUST_NO_BROWSER"):
        webbrowser.open(url)
    try:
        server.serve()
    except KeyboardInterrupt:
        pass
    finally:
        server.stop()
