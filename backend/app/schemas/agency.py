from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field


class ServiceOut(BaseModel):
    id: int
    slug: str
    category: str
    icon: str
    title_ru: str
    title_en: str
    description_ru: str
    description_en: str
    features_ru: list[str]
    features_en: list[str]

    model_config = {"from_attributes": True}


class ProjectOut(BaseModel):
    id: int
    slug: str
    category: str
    title_ru: str
    title_en: str
    summary_ru: str
    summary_en: str
    challenge_ru: str
    challenge_en: str
    solution_ru: str
    solution_en: str
    results_ru: list[str]
    results_en: list[str]
    tech_stack: list[str]
    external_url: str | None = None

    model_config = {"from_attributes": True}


class EstimateRequest(BaseModel):
    project_type: Literal["web_app", "ai_agent", "automation", "fullstack_ai"]
    complexity: Literal["mvp", "standard", "enterprise"] = "standard"
    ai_modules: list[str] = Field(default_factory=list)
    integrations_count: int = Field(default=1, ge=0, le=15)
    urgency: Literal["normal", "fast"] = "normal"
    lang: Literal["ru", "en"] = "ru"


class EstimateResponse(BaseModel):
    min_budget_usd: int
    max_budget_usd: int
    min_weeks: int
    max_weeks: int
    recommended_stack: list[str]
    summary: str


class LeadCreate(BaseModel):
    name: str = Field(min_length=2, max_length=150)
    email: str = Field(min_length=5, max_length=200)
    company: str | None = Field(default=None, max_length=200)
    service_type: str = Field(min_length=2, max_length=100)
    budget_estimate: str | None = Field(default=None, max_length=100)
    message: str = Field(min_length=5, max_length=3000)
    estimate_payload: dict | None = None


class LeadOut(BaseModel):
    id: int
    name: str
    email: str
    company: str | None
    service_type: str
    budget_estimate: str | None
    message: str
    created_at: datetime
    telegram_notified: bool = False

    model_config = {"from_attributes": True}


class ChatHistoryItem(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=2000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    lang: Literal["ru", "en"] = "ru"
    history: list[ChatHistoryItem] = Field(default_factory=list)


class ChatResponse(BaseModel):
    reply: str
    mode: Literal["llm", "fallback"]
    suggested_actions: list[str] = Field(default_factory=list)
