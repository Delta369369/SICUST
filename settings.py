import os
from pathlib import Path
import win32crypt
from cryptography.fernet import Fernet

BASE = Path(__file__).resolve().parent
DATA = Path(os.getenv("SICUST_DATA", Path(os.environ["LOCALAPPDATA"]) / "SICUST"))
DATA.mkdir(exist_ok=True, parents=True)


def secret(name):
    f = DATA / name
    if not f.exists():
        if (DATA / "plantao.sqlite").exists():
            raise RuntimeError("Chave ausente. Restaure o diretório de dados.")
        with f.open("xb") as out:
            out.write(
                win32crypt.CryptProtectData(
                    Fernet.generate_key(), None, None, None, None, 1
                )
            )
    return win32crypt.CryptUnprotectData(f.read_bytes(), None, None, None, 1)[1]


SECRET_KEY = secret("session.dpapi").decode()
CIPHER = Fernet(secret("vault.dpapi"))
HOST = os.getenv("SICUST_HOST", "127.0.0.1")
TLS = HOST != "127.0.0.1"
ALLOWED_HOSTS = [HOST]
SESSION_COOKIE_SECURE = CSRF_COOKIE_SECURE = TLS
SESSION_COOKIE_SAMESITE = CSRF_COOKIE_SAMESITE = "Strict"
SESSION_COOKIE_AGE = 900
SESSION_COOKIE_NAME = "sicust_session"
CSRF_COOKIE_NAME = "sicust_csrf"
SESSION_EXPIRE_AT_BROWSER_CLOSE = True
ROOT_URLCONF = "core.views"
INSTALLED_APPS = [
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "core",
]
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": DATA / "plantao.sqlite",
        "OPTIONS": {"timeout": 15, "transaction_mode": "IMMEDIATE"},
    }
}
TIME_ZONE = "America/Cuiaba"
USE_TZ = True
LANGUAGE_CODE = "pt-br"
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
DATA_UPLOAD_MAX_MEMORY_SIZE = 15000000
FILE_UPLOAD_MAX_MEMORY_SIZE = 15000000
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation." + n}
    for n in [
        "MinimumLengthValidator",
        "CommonPasswordValidator",
        "UserAttributeSimilarityValidator",
        "NumericPasswordValidator",
    ]
]
AUTH_PASSWORD_VALIDATORS[0]["OPTIONS"] = {"min_length": 12}
