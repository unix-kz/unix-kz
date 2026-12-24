from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import Lead
from app.schemas.agency import LeadCreate, LeadOut
from app.services.telegram_service import send_lead_notification

router = APIRouter(prefix="/api/leads", tags=["leads"])


@router.post("", response_model=LeadOut, status_code=status.HTTP_201_CREATED)
async def create_lead(payload: LeadCreate, db: Session = Depends(get_db)):
    lead = Lead(
        name=payload.name,
        email=payload.email,
        company=payload.company,
        service_type=payload.service_type,
        budget_estimate=payload.budget_estimate,
        message=payload.message,
        estimate_payload=payload.estimate_payload,
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)

    notified = await send_lead_notification(lead)
    return LeadOut(
        id=lead.id,
        name=lead.name,
        email=lead.email,
        company=lead.company,
        service_type=lead.service_type,
        budget_estimate=lead.budget_estimate,
        message=lead.message,
        created_at=lead.created_at,
        telegram_notified=notified,
    )
