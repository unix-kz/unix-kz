from fastapi import APIRouter

from app.schemas.agency import ChatRequest, ChatResponse
from app.services.ai_service import generate_chat_reply

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.post("", response_model=ChatResponse)
async def chat_with_assistant(payload: ChatRequest):
    return await generate_chat_reply(payload.message, payload.lang, payload.history)
