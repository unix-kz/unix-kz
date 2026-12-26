import httpx

from app.core.config import settings
from app.schemas.agency import ChatHistoryItem, ChatResponse

SYSTEM_PROMPT = (
    "You are the friendly AI assistant for Unix.kz — a small independent studio building "
    "MVPs, web applications (Next.js, TypeScript, Tailwind CSS, Python/FastAPI), "
    "WhatsApp/Telegram bots, and practical workflow automation for small businesses. "
    "Be honest, modest, and practical: never exaggerate or promise unrealistic enterprise guarantees. "
    "Pricing is discussed individually after understanding the task. "
    "Answer concisely in the user's language (Russian or English)."
)


def _fallback_reply(message: str, lang: str) -> ChatResponse:
    """Smart deterministic fallback when no external LLM API key is configured."""
    text = message.lower()

    if any(k in text for k in ("цен", "стоим", "бюджет", "сколько", "price", "cost", "budget")):
        reply = (
            "Стоимость зависит от задачи и обсуждается индивидуально после знакомства с требованиями. "
            "Мы работаем с небольшими проектами, MVP и ботами без лишних накруток. "
            "На странице «Калькулятор» можно заранее прикинуть ориентировочные сроки и стек."
            if lang == "ru"
            else "Pricing depends on your task and is discussed individually after reviewing the scope. "
            "We focus on small projects, MVPs, and bots with a practical approach. "
            "You can estimate timelines and stack on our Estimator page."
        )
        actions = (
            ["Открыть калькулятор", "Оставить заявку"]
            if lang == "ru"
            else ["Open Estimator", "Submit Request"]
        )
        return ChatResponse(reply=reply, mode="fallback", suggested_actions=actions)

    if any(k in text for k in ("ai", "ии", "агент", "нейросет", "документ", "автоматиз", "automat", "llm", "бот", "bot")):
        reply = (
            "Мы делаем понятных чат-ботов для Telegram и WhatsApp, подключаем готовые LLM (OpenAI / Gemini) "
            "для ответов по документам (RAG) и настраиваем базовую автоматизацию заявок и таблиц."
            if lang == "ru"
            else "We build practical Telegram & WhatsApp bots, connect LLMs (OpenAI / Gemini) "
            "for document Q&A (RAG), and set up workflow automation for leads and spreadsheets."
        )
        actions = (
            ["Посмотреть проекты", "Оценить сроки"]
            if lang == "ru"
            else ["View Projects", "Estimate Timeline"]
        )
        return ChatResponse(reply=reply, mode="fallback", suggested_actions=actions)

    if any(k in text for k in ("стек", "технолог", "stack", "tech", "docker", "fastapi", "next")):
        reply = (
            "Наш основной стек: Next.js, TypeScript и Tailwind CSS для фронтенда; Python 3 и FastAPI "
            "для бэкенда; PostgreSQL/SQLite и Docker для запуска и деплоя."
            if lang == "ru"
            else "Our core stack is Next.js, TypeScript, and Tailwind CSS on the frontend; Python 3 and FastAPI "
            "on the backend; PostgreSQL/SQLite and Docker for deployment."
        )
        actions = ["Обсудить задачу"] if lang == "ru" else ["Discuss a Task"]
        return ChatResponse(reply=reply, mode="fallback", suggested_actions=actions)

    if any(k in text for k in ("срок", "время", "быстр", "timeline", "long", "weeks")):
        reply = (
            "Небольшой бот или прототип обычно занимает 2–3 недели, а базовый веб-сервис (MVP) — 3–6 недель. "
            "Точные сроки зависят от деталей задачи — можем обсудить их после заявки."
            if lang == "ru"
            else "A small bot or prototype usually takes 2–3 weeks, and a basic web MVP takes 3–6 weeks. "
            "Exact timelines depend on your scope — happy to discuss after you send a note."
        )
        actions = ["Открыть калькулятор"] if lang == "ru" else ["Open Estimator"]
        return ChatResponse(reply=reply, mode="fallback", suggested_actions=actions)

    reply = (
        "Привет! Я AI-помощник Unix.kz. Мы небольшая команда для создания MVP, веб-приложений, "
        "ботов для WhatsApp/Telegram и автоматизации малого бизнеса. "
        "Расскажите о вашей задаче или спросите про стек и сроки!"
        if lang == "ru"
        else "Hello! I'm the Unix.kz AI assistant. We're a small studio building MVPs, web apps, "
        "WhatsApp/Telegram bots, and automation for small businesses. "
        "Tell me about your task or ask about our stack and timelines!"
    )
    actions = (
        ["Сколько стоит проект?", "Какие боты вы делаете?", "Какой стек используете?"]
        if lang == "ru"
        else ["How does pricing work?", "What bots do you build?", "What is your tech stack?"]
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
