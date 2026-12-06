"""Run from the backend folder:  pip install -r requirements-dev.txt && pytest"""
import os
import tempfile

_tmp = tempfile.mkdtemp()
os.environ["DATABASE_URL"] = f"sqlite:///{_tmp}/test.db"
os.environ["UPLOAD_DIR"] = f"{_tmp}/uploads"
os.environ["SENSOR_API_KEY"] = "secret"
os.environ["PLANTNET_API_KEY"] = ""  # tests never call the real service

import cv2  # noqa: E402
import numpy as np  # noqa: E402
import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

from app.main import app  # noqa: E402
from app.routers import observations  # noqa: E402
from app.services.gemini import ChangeAnalysis, PlantAnalysis  # noqa: E402

KEY = {"X-API-Key": "secret"}
ME = {"X-User-Id": "test-user-0000000001"}
OTHER = {"X-User-Id": "test-user-0000000002"}


@pytest.fixture(scope="module")
def client():
    with TestClient(app, headers=ME) as c:
        yield c


@pytest.fixture(scope="module")
def plant_id(client):
    r = client.post("/api/plants", json={"name": "Ficus"})
    assert r.status_code == 201
    return r.json()["data"]["id"]


def jpeg_bytes():
    ok, buf = cv2.imencode(".jpg", np.full((64, 64, 3), 120, dtype=np.uint8))
    return buf.tobytes()


def fake_analysis(is_plant=True, status="healthy"):
    return PlantAnalysis(is_plant=is_plant, plant_type="Ficus", image_quality="good", health_status=status,
                         visible_features=["green leaves"], possible_concerns=[], recommendation="Keep going",
                         summary="Looks fine", confidence=0.9)


def test_envelope_and_utc_dates(client, plant_id):
    r = client.get(f"/api/plants/{plant_id}")
    assert r.json()["success"] is True
    assert r.json()["data"]["created_at"].endswith("Z")


def test_sensor_requires_key(client, plant_id):
    r = client.post("/api/sensors", json={"plant_id": plant_id, "temperature": 21.5})
    assert r.status_code == 401


def test_sensor_ok_and_list(client, plant_id):
    body = {"plant_id": plant_id, "temperature": 21.5, "air_humidity": None, "soil_moisture": 40}
    r = client.post("/api/sensors", json=body, headers=KEY)
    assert r.status_code == 201
    rows = client.get(f"/api/plants/{plant_id}/sensors").json()["data"]
    assert rows[-1]["temperature"] == 21.5 and rows[-1]["air_humidity"] is None
    assert rows[-1]["created_at"].endswith("Z")


def test_sensor_validation(client, plant_id):
    assert client.post("/api/sensors", json={"plant_id": plant_id}, headers=KEY).status_code == 422
    assert client.post("/api/sensors", json={"plant_id": plant_id, "soil_moisture": 150}, headers=KEY).status_code == 422
    assert client.post("/api/sensors", json={"plant_id": 9999, "temperature": 20}, headers=KEY).status_code == 404


def test_analyze_flow_and_compare(client, plant_id, monkeypatch):
    monkeypatch.setattr(observations, "analyze_image", lambda jpeg, ctx=None, hint=None, language=None: fake_analysis())
    files = {"image": ("p.jpg", jpeg_bytes(), "image/jpeg")}
    r = client.post("/api/analyze", files=files, data={"plant_id": str(plant_id)})
    assert r.status_code == 201, r.text
    obs = r.json()["data"]
    assert obs["health_status"] == "healthy" and obs["image_url"].startswith("/uploads/")
    assert client.get(obs["image_url"]).status_code == 200

    assert client.get(f"/api/plants/{plant_id}/compare").json()["data"]["previous"] is None

    monkeypatch.setattr(observations, "analyze_image", lambda jpeg, ctx=None, hint=None, language=None: fake_analysis(status="attention"))
    client.post("/api/analyze", files=files, data={"plant_id": str(plant_id)})
    cmp = client.get(f"/api/plants/{plant_id}/compare").json()["data"]
    assert cmp["status_changed"] is True and cmp["latest"]["health_status"] == "attention"
    assert len(client.get(f"/api/plants/{plant_id}/observations").json()["data"]) == 2


def test_analyze_rejects_bad_input(client, plant_id, monkeypatch):
    r = client.post("/api/analyze", files={"image": ("x.jpg", b"not an image", "image/jpeg")},
                    data={"plant_id": str(plant_id)})
    assert r.status_code == 400

    monkeypatch.setattr(observations, "analyze_image", lambda jpeg, ctx=None, hint=None, language=None: fake_analysis(is_plant=False))
    r = client.post("/api/analyze", files={"image": ("p.jpg", jpeg_bytes(), "image/jpeg")},
                    data={"plant_id": str(plant_id)})
    assert r.status_code == 422


def test_low_confidence_is_unclear_and_plantnet_is_returned(client, plant_id, monkeypatch):
    weak = fake_analysis(status="attention")
    weak.confidence = 0.2
    monkeypatch.setattr(observations, "analyze_image", lambda jpeg, ctx=None, hint=None, language=None: weak)
    monkeypatch.setattr(observations.plantnet, "identify", lambda jpeg: {
        "status": "ok",
        "species": [{"scientific_name": "Ficus benjamina", "common_name": None, "score": 0.8}],
        "diseases": [{"code": "A", "name": "strong", "score": 0.7}, {"code": "B", "name": "weak", "score": 0.05}],
    })
    r = client.post("/api/analyze", files={"image": ("p.jpg", jpeg_bytes(), "image/jpeg")},
                    data={"plant_id": str(plant_id)})
    obs = r.json()["data"]
    assert obs["health_status"] == "unclear"
    assert obs["species_guesses"][0]["scientific_name"] == "Ficus benjamina"
    assert [d["name"] for d in obs["disease_guesses"]] == ["strong"]


def test_ai_compare_is_stored_and_marked_not_a_diagnosis(client, monkeypatch):
    pid = client.post("/api/plants", json={"name": "Tomato"}).json()["data"]["id"]
    monkeypatch.setattr(observations, "analyze_image", lambda jpeg, ctx=None, hint=None, language=None: fake_analysis())
    files = {"image": ("p.jpg", jpeg_bytes(), "image/jpeg")}

    # one observation is not enough
    client.post("/api/analyze", files=files, data={"plant_id": str(pid)})
    assert client.post(f"/api/plants/{pid}/compare").status_code == 409

    client.post("/api/analyze", files=files, data={"plant_id": str(pid)})
    fake = ChangeAnalysis(comparable=True, change_level="notable", changes=["yellow spots"],
                          possible_concerns=[], confidence=0.9, summary="Spots appeared", recommendation="Inspect")
    monkeypatch.setattr(observations, "compare_images", lambda before, after, ctx=None, language=None: fake)
    r = client.post(f"/api/plants/{pid}/compare")
    assert r.status_code == 200, r.text
    ai = r.json()["data"]["ai"]
    assert ai["status"] == "needs_inspection" and ai["is_diagnosis"] is False

    # the answer is stored and returned by GET without calling the AI again
    monkeypatch.setattr(observations, "compare_images", lambda *a, **k: 1 / 0)
    again = client.get(f"/api/plants/{pid}/compare").json()["data"]
    assert again["ai"]["changes"] == ["yellow spots"]

    # an uncertain comparison is reported as unclear
    weak = ChangeAnalysis(comparable=False, change_level="notable", changes=[], possible_concerns=[],
                          confidence=0.9, summary="Different angle", recommendation="Retake",
                          retake_advice="Same place and light")
    monkeypatch.setattr(observations, "compare_images", lambda before, after, ctx=None, language=None: weak)
    ai = client.post(f"/api/plants/{pid}/compare?against=first").json()["data"]["ai"]
    assert ai["status"] == "unclear" and ai["retake_advice"]


def test_users_do_not_see_each_other(client, plant_id):
    assert plant_id not in [p["id"] for p in client.get("/api/plants", headers=OTHER).json()["data"]]
    for path in ("", "/observations", "/sensors", "/compare"):
        assert client.get(f"/api/plants/{plant_id}{path}", headers=OTHER).status_code == 404
    assert client.post(f"/api/plants/{plant_id}/compare", headers=OTHER).status_code == 404
    r = client.post("/api/analyze", headers=OTHER, files={"image": ("p.jpg", jpeg_bytes(), "image/jpeg")},
                    data={"plant_id": str(plant_id)})
    assert r.status_code == 404
    assert client.get("/api/plants", headers={"X-User-Id": ""}).status_code == 400


def test_delete_species_and_plant(client):
    pid = client.post("/api/plants", json={"name": "Temp", "species": "Rose"}).json()["data"]["id"]
    assert client.delete(f"/api/plants/{pid}", headers=OTHER).status_code == 404
    assert client.delete(f"/api/plants/{pid}/species").json()["data"]["species"] is None
    assert client.delete(f"/api/plants/{pid}").status_code == 200
    assert client.get(f"/api/plants/{pid}").status_code == 404


def test_account_login_shares_plants_between_devices(client):
    a = {"X-User-Id": "a" * 20}
    b = {"X-User-Id": "b" * 20}
    pid = client.post("/api/plants", json={"name": "Томат"}, headers=a).json()["data"]["id"]

    r = client.post("/api/auth/register", json={"username": "Tester", "password": "secret1"}, headers=a)
    assert r.status_code == 201
    token = r.json()["data"]["token"]
    assert client.post("/api/auth/register", json={"username": "tester", "password": "secret1"}).status_code == 409
    assert client.post("/api/auth/login", json={"username": "tester", "password": "wrong"}).status_code == 401

    # растение, добавленное до входа, перешло в аккаунт
    auth = {"Authorization": f"Bearer {token}"}
    assert any(p["id"] == pid for p in client.get("/api/plants", headers={**b, **auth}).json()["data"])
    # второе устройство входит по паролю и видит то же самое
    t2 = client.post("/api/auth/login", json={"username": "tester", "password": "secret1"}, headers=b).json()["data"]["token"]
    assert any(p["id"] == pid for p in client.get("/api/plants", headers={**b, "Authorization": f"Bearer {t2}"}).json()["data"])
    # без входа чужие растения не видны
    assert not any(p["id"] == pid for p in client.get("/api/plants", headers=b).json()["data"])
