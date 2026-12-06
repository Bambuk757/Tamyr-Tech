"""Пароли и токены входа. Только стандартная библиотека, ничего устанавливать не нужно."""
import base64
import hashlib
import hmac
import json
import os
import secrets
import time

TOKEN_TTL = 60 * 60 * 24 * 90  # вход действует 90 дней
# Если AUTH_SECRET не задан, токены перестанут работать после перезапуска сервера (нужно войти заново).
_SECRET = (os.getenv("AUTH_SECRET") or secrets.token_hex(32)).encode()


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return f"{salt.hex()}${digest.hex()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        salt_hex, digest_hex = stored.split("$")
        digest = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt_hex), n=2**14, r=8, p=1)
    except ValueError:
        return False
    return hmac.compare_digest(digest.hex(), digest_hex)


def _sign(data: str) -> str:
    return hmac.new(_SECRET, data.encode(), hashlib.sha256).hexdigest()


def make_token(user_id: int, username: str, now: float | None = None) -> str:
    payload = {"uid": user_id, "name": username, "exp": int((now or time.time()) + TOKEN_TTL)}
    body = base64.urlsafe_b64encode(json.dumps(payload).encode()).decode().rstrip("=")
    return f"{body}.{_sign(body)}"


def read_token(token: str, now: float | None = None):
    """Возвращает (user_id, username) или None, если токен подделан или просрочен."""
    try:
        body, sig = token.split(".")
        if not hmac.compare_digest(sig, _sign(body)):
            return None
        payload = json.loads(base64.urlsafe_b64decode(body + "=" * (-len(body) % 4)))
        if payload["exp"] < (now or time.time()):
            return None
        return int(payload["uid"]), str(payload["name"])
    except (ValueError, KeyError, TypeError):
        return None
