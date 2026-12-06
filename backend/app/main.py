import logging
import os
from contextlib import asynccontextmanager

from dotenv import load_dotenv

load_dotenv()  # must run before the modules below read environment variables

from fastapi import FastAPI, Request  # noqa: E402
from fastapi.exceptions import RequestValidationError  # noqa: E402
from fastapi.middleware.cors import CORSMiddleware  # noqa: E402
from fastapi.responses import JSONResponse  # noqa: E402
from fastapi.staticfiles import StaticFiles  # noqa: E402
from sqlalchemy import inspect, text  # noqa: E402
from starlette.exceptions import HTTPException as StarletteHTTPException  # noqa: E402

from . import models  # noqa: E402,F401  (registers tables on Base)
from .database import Base, engine  # noqa: E402
from .routers import auth, health, observations, plants, sensors  # noqa: E402

log = logging.getLogger("uvicorn.error")

UPLOAD_DIR = os.getenv("UPLOAD_DIR", "uploads")
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if o.strip()]

# Сайт можно открывать с телефона по адресу компьютера в локальной сети (например http://192.168.1.50:5173),
# поэтому адреса локальных сетей тоже разрешены. Для публикации в интернет добавьте домен в CORS_ORIGINS.
LAN_ORIGIN_REGEX = (
    r"^https?://(localhost|127\.0\.0\.1|192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}"
    r"|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})(:\d+)?$"
)

os.makedirs(UPLOAD_DIR, exist_ok=True)  # must exist before StaticFiles is mounted


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    # База, созданная раньше, ещё не знает о владельцах: добавляем колонку.
    if "owner_id" not in [c["name"] for c in inspect(engine).get_columns("plants")]:
        with engine.begin() as conn:
            conn.execute(text("ALTER TABLE plants ADD COLUMN owner_id VARCHAR(64)"))
    yield


app = FastAPI(title="Plant Memory API", version="0.2.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_origin_regex=LAN_ORIGIN_REGEX,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


def error_response(status: int, code: str, message: str, details=None):
    return JSONResponse(
        status_code=status,
        content={"success": False, "error": {"code": code, "message": message, "details": details}},
    )


@app.exception_handler(StarletteHTTPException)
async def http_exception_handler(request: Request, exc: StarletteHTTPException):
    return error_response(exc.status_code, f"http_{exc.status_code}", str(exc.detail))


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    details = [
        {"field": ".".join(str(p) for p in e["loc"] if p != "body"), "message": e["msg"]}
        for e in exc.errors()
    ]
    return error_response(422, "validation_error", "Некорректные данные запроса", details)


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    # Log the real error on the server, but do not leak internals to the client.
    log.exception("Unhandled error on %s %s", request.method, request.url.path, exc_info=exc)
    return error_response(500, "internal_error", "Внутренняя ошибка сервера")


app.include_router(health.router)
app.include_router(auth.router)
app.include_router(plants.router)
app.include_router(sensors.router)
app.include_router(observations.router)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")
