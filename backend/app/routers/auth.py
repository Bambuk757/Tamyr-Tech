import re

from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..auth import hash_password, make_token, verify_password
from ..database import get_db
from ..models import Plant, User
from ..owner import account_owner, get_user
from ..schemas import ApiResponse

router = APIRouter(prefix="/api/auth", tags=["auth"])

USERNAME_RE = re.compile(r"^[a-z0-9_.-]{3,30}$")


class Credentials(BaseModel):
    username: str
    password: str


class Session_(BaseModel):
    token: str
    username: str


def _claim_browser_plants(db: Session, browser_id: str, user: User) -> None:
    """Растения, добавленные в этом браузере до входа, переходят в аккаунт."""
    if re.fullmatch(r"[A-Za-z0-9-]{16,64}", browser_id or ""):
        db.query(Plant).filter(Plant.owner_id == browser_id).update({Plant.owner_id: account_owner(user.id)})
        db.commit()


@router.post("/register", response_model=ApiResponse[Session_], status_code=201)
def register(payload: Credentials, x_user_id: str = Header(default=""), db: Session = Depends(get_db)):
    username = payload.username.strip().lower()
    if not USERNAME_RE.match(username):
        raise HTTPException(422, "Логин: 3–30 символов, латиница, цифры и . _ -")
    if len(payload.password) < 6 or len(payload.password) > 100:
        raise HTTPException(422, "Пароль: от 6 символов")
    if db.query(User).filter(User.username == username).first():
        raise HTTPException(409, "Такой логин уже занят")
    user = User(username=username, password_hash=hash_password(payload.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    _claim_browser_plants(db, x_user_id, user)
    return ApiResponse(data=Session_(token=make_token(user.id, user.username), username=user.username))


@router.post("/login", response_model=ApiResponse[Session_])
def login(payload: Credentials, x_user_id: str = Header(default=""), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == payload.username.strip().lower()).first()
    # Одно и то же сообщение для неверного логина и пароля.
    if user is None or not verify_password(payload.password, user.password_hash):
        raise HTTPException(401, "Неверный логин или пароль")
    _claim_browser_plants(db, x_user_id, user)
    return ApiResponse(data=Session_(token=make_token(user.id, user.username), username=user.username))


@router.get("/me", response_model=ApiResponse[Session_])
def me(user: User = Depends(get_user)):
    if user is None:
        raise HTTPException(401, "Вы не вошли")
    return ApiResponse(data=Session_(token="", username=user.username))
