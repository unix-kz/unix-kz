from app.schemas.agency import EstimateRequest, EstimateResponse

BASE_COST = {
    "web_app": 3500,
    "ai_agent": 4000,
    "automation": 2500,
    "fullstack_ai": 6000,
}

BASE_WEEKS = {
    "web_app": 4,
    "ai_agent": 3,
    "automation": 2,
    "fullstack_ai": 6,
}

COMPLEXITY_MULTIPLIER = {
    "mvp": 0.85,
    "standard": 1.25,
    "enterprise": 1.9,
}

AI_MODULE_COST = {
    "rag": 1500,
    "doc_ocr": 1800,
    "chatbot": 1200,
    "workflow_agents": 2000,
}


def calculate_estimate(payload: EstimateRequest) -> EstimateResponse:
    """Compute realistic project budget and timeline range."""
    base = BASE_COST[payload.project_type]
    weeks = BASE_WEEKS[payload.project_type]

    ai_extra = sum(AI_MODULE_COST.get(mod, 1000) for mod in payload.ai_modules)
    integrations_extra = payload.integrations_count * 450

    multiplier = COMPLEXITY_MULTIPLIER[payload.complexity]
    urgency_multiplier = 1.25 if payload.urgency == "fast" else 1.0

    raw_cost = (base + ai_extra + integrations_extra) * multiplier * urgency_multiplier
    min_budget = int(round(raw_cost * 0.9 / 100) * 100)
    max_budget = int(round(raw_cost * 1.2 / 100) * 100)

    total_weeks = weeks + len(payload.ai_modules) + (payload.integrations_count // 3)
    if payload.complexity == "enterprise":
        total_weeks += 3
    elif payload.complexity == "mvp":
        total_weeks = max(2, total_weeks - 1)

    if payload.urgency == "fast":
        min_weeks = max(2, int(total_weeks * 0.75))
        max_weeks = max(min_weeks + 1, total_weeks)
    else:
        min_weeks = max(2, total_weeks)
        max_weeks = total_weeks + 2

    stack = ["Next.js", "TypeScript", "Tailwind CSS", "Python 3", "FastAPI", "Docker"]
    if payload.project_type in ("ai_agent", "fullstack_ai") or payload.ai_modules:
        stack.extend(["LLM Orchestration", "PostgreSQL / pgvector"])

    if payload.lang == "ru":
        summary = (
            f"Ориентировочная оценка: ${min_budget:,} – ${max_budget:,}, "
            f"срок реализации {min_weeks}–{max_weeks} нед."
        )
    else:
        summary = (
            f"Estimated budget: ${min_budget:,} – ${max_budget:,}, "
            f"timeline {min_weeks}–{max_weeks} weeks."
        )

    return EstimateResponse(
        min_budget_usd=min_budget,
        max_budget_usd=max_budget,
        min_weeks=min_weeks,
        max_weeks=max_weeks,
        recommended_stack=stack,
        summary=summary,
    )
