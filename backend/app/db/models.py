from datetime import datetime, timezone
from sqlalchemy import DateTime, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.database import Base


class Service(Base):
    """Agency service offering (bilingual RU/EN)."""

    __tablename__ = "services"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    slug: Mapped[str] = mapped_column(String(100), unique=True, index=True)
    category: Mapped[str] = mapped_column(String(50), index=True)
    icon: Mapped[str] = mapped_column(String(50))
    title_ru: Mapped[str] = mapped_column(String(200))
    title_en: Mapped[str] = mapped_column(String(200))
    description_ru: Mapped[str] = mapped_column(Text)
    description_en: Mapped[str] = mapped_column(Text)
    features_ru: Mapped[list[str]] = mapped_column(JSON)
    features_en: Mapped[list[str]] = mapped_column(JSON)


class Project(Base):
    """Agency portfolio case study (bilingual RU/EN)."""

    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    slug: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    category: Mapped[str] = mapped_column(String(50), index=True)
    title_ru: Mapped[str] = mapped_column(String(200))
    title_en: Mapped[str] = mapped_column(String(200))
    summary_ru: Mapped[str] = mapped_column(Text)
    summary_en: Mapped[str] = mapped_column(Text)
    challenge_ru: Mapped[str] = mapped_column(Text)
    challenge_en: Mapped[str] = mapped_column(Text)
    solution_ru: Mapped[str] = mapped_column(Text)
    solution_en: Mapped[str] = mapped_column(Text)
    results_ru: Mapped[list[str]] = mapped_column(JSON)
    results_en: Mapped[list[str]] = mapped_column(JSON)
    tech_stack: Mapped[list[str]] = mapped_column(JSON)
    external_url: Mapped[str | None] = mapped_column(String(300), nullable=True)


class Lead(Base):
    """Incoming client project inquiry / lead."""

    __tablename__ = "leads"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(150))
    email: Mapped[str] = mapped_column(String(200))
    company: Mapped[str | None] = mapped_column(String(200), nullable=True)
    service_type: Mapped[str] = mapped_column(String(100))
    budget_estimate: Mapped[str | None] = mapped_column(String(100), nullable=True)
    message: Mapped[str] = mapped_column(Text)
    estimate_payload: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
