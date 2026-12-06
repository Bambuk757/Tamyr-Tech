from datetime import datetime, timezone

from sqlalchemy import JSON, Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from .database import Base


def utcnow():
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"
    __table_args__ = {"sqlite_autoincrement": True}

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(40), unique=True, nullable=False, index=True)  # в нижнем регистре
    password_hash = Column(String(200), nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class Plant(Base):
    __tablename__ = "plants"
    __table_args__ = {"sqlite_autoincrement": True}

    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(String(64), nullable=True, index=True)  # случайный ID браузера владельца
    name = Column(String(100), nullable=False)
    species = Column(String(100), nullable=True)
    location = Column(String(100), nullable=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    observations = relationship("Observation", back_populates="plant", cascade="all, delete-orphan")
    sensor_readings = relationship("SensorReading", back_populates="plant", cascade="all, delete-orphan")


class Observation(Base):
    __tablename__ = "observations"

    id = Column(Integer, primary_key=True, index=True)
    plant_id = Column(Integer, ForeignKey("plants.id"), nullable=False, index=True)
    image_path = Column(String(255), nullable=False)
    observed_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    # Full structured Gemini result (plant_type, image_quality, recommendation, ...)
    analysis_result = Column(JSON, nullable=True)
    # Kept as separate columns so they are easy to query and compare over time.
    visible_features = Column(JSON, nullable=True)    # list of strings: what is seen
    possible_concerns = Column(JSON, nullable=True)   # list of strings: possible explanations, NOT diagnoses
    confidence = Column(Float, nullable=True)         # 0.0 - 1.0

    plant = relationship("Plant", back_populates="observations")


class SensorReading(Base):
    __tablename__ = "sensor_readings"

    id = Column(Integer, primary_key=True, index=True)
    plant_id = Column(Integer, ForeignKey("plants.id"), nullable=False, index=True)
    # Nullable on purpose: a failed sensor read is stored as missing, never faked.
    temperature = Column(Float, nullable=True)
    air_humidity = Column(Float, nullable=True)
    soil_moisture = Column(Float, nullable=True)
    recorded_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    plant = relationship("Plant", back_populates="sensor_readings")
