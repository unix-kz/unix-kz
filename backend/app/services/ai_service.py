import httpx

from app.core.config import settings
from app.schemas.agency import ChatHistoryItem, ChatResponse

SYSTEM_PROMPT = (
    "You are the official AI consultant for Unix.kz — a digital agency specializing in "
    "web applications (Next.js, TypeScript, Tailwind CSS, Python/FastAPI, Docker), "
    "AI solutions (LLM agents, RAG, document processing), and workflow automation. "
    "Be concise, practical, and helpful. Answer in the user's language (Russian or English)."
)


def _fallback_reply(message: str, lang: str) -> ChatResponse:
    """Smart deterministic fallback when no external LLM API key is configured."""
    text = message.lower()

    if any(k in text for k in ("цен", "стоим", "бюджет", "сколько", "price", "cost", "budget")):
        reply = (
            "Стоимость проектов в Unix.kz начинается от $2,500 за автоматизацию процессов, "
            "от $3,500 за веб-приложения на Next.js + FastAPI и от $4,000 за внедрение AI-агентов. "
            "Воспользуйтесь калькулятором на странице, чтобы получить точный расчёт за 10 секунд."
            if lang == "ru"
            else "Projects at Unix.kz start at $2,500 for workflow automation, $3,500 for Next.js + FastAPI web apps, "
            "and $4,000 for custom AI agents. Try our interactive estimator on the page for an instant quote."
        )
        actions = (
            ["Открыть калькулятор", "Оставить заявку"]
            if lang == "ru"
            else ["Open Estimator", "Submit Request"]
        )
        return ChatResponse(reply=reply, mode="fallback", suggested_actions=actions)

    if any(k in text for k in ("ai", "ии", "агент", "нейросет", "документ", "автоматиз", "automat", "llm")):
        reply = (
            "Мы создаём AI-агентов для обработки документов (OCR + LLM), корпоративные RAG-ассистенты "
            "и автоматизируем рутинные задачи с интеграцией в CRM, ERP и Telegram. "
            "Например, наш кейс по обработке документов сократил ручной труд на 85%."
            if lang == "ru"
            else "We build AI agents for document processing (OCR + LLM), enterprise RAG assistants, "
            "and routine workflow automation integrated with CRM, ERP, and Telegram. "
            "Our document processing case reduced manual work by 85%."
        )
        actions = (
            ["Посмотреть кейсы", "Рассчитать AI-проект"]
            if lang == "ru"
            else ["View Case Studies", "Estimate AI Project"]
        )
        return ChatResponse(reply=reply, mode="fallback", suggested_actions=actions)

    if any(k in text for k in ("стек", "технолог", "stack", "tech", "docker", "fastapi", "next")):
        reply = (
            "Наш основной стек: Next.js, TypeScript и Tailwind CSS для фронтенда; Python 3 и FastAPI "
            "для высоконагруженного бэкенда; Docker и Docker Compose для надёжного деплоя."
            if lang == "ru"
            else "Our core stack is Next.js, TypeScript, and Tailwind CSS on the frontend; Python 3 and FastAPI "
            "for high-performance backends; Docker and Docker Compose for reliable deployment."
        )
        actions = ["Обсудить архитектуру"] if lang == "ru" else ["Discuss Architecture"]
        return ChatResponse(reply=reply, mode="fallback", suggested_actions=actions)

    if any(k in text for k in ("срок", "время", "быстр", "timeline", "long", "weeks")):
        reply = (
            "Средний срок запуска MVP: 2–4 недели для автоматизации или AI-агента и 4–6 недель "
            "для полноценного веб-приложения. Мы работаем короткими спринтами с прозрачной демонстрацией."
            if lang == "ru"
            else "Typical MVP delivery takes 2–4 weeks for automation or an AI agent, and 4–6 weeks "
            "for a full-stack web application. We ship in short sprints with transparent demos."
        )
        actions = ["Рассчитать сроки"] if lang == "ru" else ["Estimate Timeline"]
        return ChatResponse(reply=reply, mode="fallback", suggested_actions=actions)

    reply = (
        "Привет! Я AI-консультант Unix.kz. Мы разрабатываем веб-приложения (Next.js + FastAPI), "
        "внедряем AI-агентов для обработки документов и автоматизируем рутинные бизнес-процессы. "
        "Расскажите о вашей задаче или спросите про стек, сроки и стоимость!"
        if lang == "ru"
        else "Hello! I'm the Unix.kz AI consultant. We build web apps (Next.js + FastAPI), "
        "deploy AI agents for document processing, and automate routine workflows. "
        "Tell me about your task or ask about our stack, timelines, and pricing!"
    )
    actions = (
        ["Сколько стоит проект?", "Расскажи про AI-агентов", "Какой стек используете?"]
        if lang == "ru"
        else ["How much does a project cost?", "Tell me about AI agents", "What is your tech stack?"]
    )
    return ChatResponse(reply=reply, mode="fallback", suggested_actions=actions)


async def generate_chat_reply(
    message: str, lang: str, history: list[ChatHistoryItem]
) -> ChatResponse:
    """Generate a reply using configured LLM API or intelligent fallback."""
    provider = settings.llm_provider.lower()
    api_key = settings.llm_api_key.strip()

    if provider == "fallback" or not api_key:
        return _fallback_reply(message, lang)

    try:
        if provider == "gemini" or (provider == "auto" and api_key.startswith("AIza")):
            url = (
                f"https://generativelanguage.googleapis.com/v1beta/models/"
                f"{settings.llm_model or 'gemini-2.0-flash'}:generateContent?key={api_key}"
            )
            contents = [{"role": "user", "parts": [{"text": f"{SYSTEM_PROMPT}\nLanguage: {lang}"}]}]
            for item in history[-6:]:
                role = "model" if item.role == "assistant" else "user"
                contents.append({"role": role, "parts": [{"text": item.content}]})
            contents.append({"role": "user", "parts": [{"text": message}]})

            async with httpx.AsyncClient(timeout=15.0) as client:
                resp = await client.post(url, json={"contents": contents})
                resp.raise_for_status()
                data = resp.json()
                reply_text = data["candidates"][0]["content"]["parts"][0]["text"]
                return ChatResponse(reply=reply_text.strip(), mode="llm", suggested_actions=[])

        # Default: OpenAI-compatible chat completions
        base_url = settings.llm_base_url.rstrip("/")
        messages = [{"role": "system", "content": f"{SYSTEM_PROMPT} Preferred language: {lang}."}]
        for item in history[-6:]:
            messages.append({"role": item.role, "content": item.content})
        messages.append({"role": "user", "content": message})

        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.post(
                f"{base_url}/chat/completions",
                headers={"Authorization": f"Bearer {api_key}"},
                json={"model": settings.llm_model, "messages": messages, "temperature": 0.5},
            )
            resp.raise_for_status()
            data = resp.json()
            reply_text = data["choices"][0]["message"]["content"]
            return ChatResponse(reply=reply_text.strip(), mode="llm", suggested_actions=[])
    except Exception:
        return _fallback_reply(message, lang)
