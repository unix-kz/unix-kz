import httpx

from app.core.config import settings
from app.db.models import Lead


async def send_lead_notification(lead: Lead) -> bool:
    """Send a Telegram notification if bot token and chat ID are configured."""
    token = settings.telegram_bot_token.strip()
    chat_id = settings.telegram_chat_id.strip()
    if not token or not chat_id:
        return False

    text = (
        f"🚀 *Новая заявка на Unix.kz*\n\n"
        f"👤 *Имя:* {lead.name}\n"
        f"📧 *Email:* {lead.email}\n"
        f"🏢 *Компания:* {lead.company or '—'}\n"
        f"🛠 *Услуга:* {lead.service_type}\n"
        f"💰 *Бюджет:* {lead.budget_estimate or '—'}\n\n"
        f"💬 *Сообщение:*\n{lead.message}"
    )

    url = f"https://api.telegram.org/bot{token}/sendMessage"
    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            resp = await client.post(
                url,
                json={"chat_id": chat_id, "text": text, "parse_mode": "Markdown"},
            )
            return resp.status_code == 200
    except Exception:
        return False
