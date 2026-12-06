"""Кому принадлежит растение.

Если человек вошёл в аккаунт (заголовок Authorization: Bearer ...), владелец — его аккаунт, и растения
одинаковы на всех его устройствах. Без входа работает старая схема: случайный X-User-Id браузера.
"""
import re

from fastapi import Depends, Header, HTTPException
from sqlalchemy.orm import Session

from .auth import read_token
from .database import get_db
from .models import Plant, User


def account_owner(user_id: int) -> str:
    return f"u{user_id}"


def get_user(authorization: str = Header(default=""), db: Session = Depends(get_db)):
    """Вошедший пользователь или None. Битый или старый токен считается «не вошёл»."""
    if not authorization.startswith("Bearer "):
        return None
    parsed = read_token(authorization[7:].strip())
    if parsed is None:
        return None
    user = db.get(User, parsed[0])
    # Если база была пересоздана, номер мог достаться другому человеку: сверяем и имя.
    if user is None or user.username != parsed[1]:
        return None
    return user


def get_owner(x_user_id: str = Header(default=""), user=Depends(get_user)) -> str:
    if user is not None:
        return account_owner(user.id)
    if not re.fullmatch(r"[A-Za-z0-9-]{16,64}", x_user_id):
        raise HTTPException(status_code=400, detail="Не передан идентификатор пользователя. Обновите страницу.")
    return x_user_id


def get_own_plant(db: Session, plant_id: int, owner: str) -> Plant:
    """Чужое растение выглядит так же, как несуществующее."""
    plant = db.get(Plant, plant_id)
    if plant is None or plant.owner_id != owner:
        raise HTTPException(status_code=404, detail=f"Растение {plant_id} не найдено")
    return plant
