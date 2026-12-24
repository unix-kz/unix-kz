from fastapi import APIRouter

from app.schemas.agency import EstimateRequest, EstimateResponse
from app.services.estimator_service import calculate_estimate

router = APIRouter(prefix="/api/estimate", tags=["estimate"])


@router.post("", response_model=EstimateResponse)
def estimate_project(payload: EstimateRequest):
    return calculate_estimate(payload)
