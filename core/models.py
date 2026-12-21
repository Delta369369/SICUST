import json
from django.db import models
from django.conf import settings
from django.contrib.auth.models import User


def pack(data):
    return settings.CIPHER.encrypt(json.dumps(data, ensure_ascii=False).encode())


def unpack(blob):
    return json.loads(settings.CIPHER.decrypt(bytes(blob)))


class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.PROTECT)
    role = models.CharField(max_length=20)
    temporary = models.BooleanField(default=True)


class Unit(models.Model):
    name = models.CharField(max_length=120, default="Delegacia piloto")
    cutoff = models.CharField(max_length=5, default="16:00")


class Stay(models.Model):
    info = models.BinaryField()
    start = models.DateTimeField()
    end = models.DateTimeField(null=True)


class Event(models.Model):
    stay = models.ForeignKey(Stay, on_delete=models.PROTECT, related_name="events")
    author = models.ForeignKey(User, on_delete=models.PROTECT)
    kind = models.CharField(max_length=80)
    at = models.DateTimeField()
    created = models.DateTimeField(auto_now_add=True)
    payload = models.BinaryField()
    image = models.BinaryField(null=True)
    token = models.UUIDField(unique=True)
    replaces = models.ForeignKey(
        "self", on_delete=models.PROTECT, null=True, related_name="changes"
    )


class Audit(models.Model):
    stamp = models.DateTimeField(auto_now_add=True)
    actor = models.CharField(max_length=160)
    action = models.TextField()


class Report(models.Model):
    day = models.DateField(unique=True)
    content = models.BinaryField()
