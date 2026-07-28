from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.dependencies import get_db, get_current_user, require_role
from app.models.user import User
from app.models.hackathon import Hackathon
from app.schemas.hackathon import HackathonCreate, HackathonResponse

router = APIRouter()

@router.post("/", response_model=HackathonResponse)
def create_hackathon(
    hackathon: HackathonCreate, 
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("organizer"))
):
    new_hackathon = Hackathon(**hackathon.model_dump(), organizer_id=current_user.id)
    db.add(new_hackathon)
    db.commit()
    db.refresh(new_hackathon)
    return new_hackathon

@router.get("/", response_model=List[HackathonResponse])
def get_hackathons(db: Session = Depends(get_db)):
    return db.query(Hackathon).all()

@router.get("/{hackathon_id}", response_model=HackathonResponse)
def get_hackathon(hackathon_id: int, db: Session = Depends(get_db)):
    hackathon = db.query(Hackathon).filter(Hackathon.id == hackathon_id).first()
    if not hackathon:
        raise HTTPException(status_code=404, detail="Hackathon not found")
    return hackathon
