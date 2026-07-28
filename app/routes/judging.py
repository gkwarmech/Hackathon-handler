from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List

from app.core.dependencies import get_db, require_role, get_current_user
from app.models.user import User
from app.models.judging import JudgingCriteria, Score
from app.models.project import Project
from app.schemas.judging import JudgingCriteriaCreate, JudgingCriteriaResponse, ScoreCreate, ScoreResponse

router = APIRouter()

@router.post("/criteria", response_model=JudgingCriteriaResponse)
def create_criteria(
    criteria: JudgingCriteriaCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("organizer"))
):
    new_criteria = JudgingCriteria(**criteria.model_dump())
    db.add(new_criteria)
    db.commit()
    db.refresh(new_criteria)
    return new_criteria

@router.get("/criteria/hackathon/{hackathon_id}", response_model=List[JudgingCriteriaResponse])
def get_criteria(hackathon_id: int, db: Session = Depends(get_db)):
    return db.query(JudgingCriteria).filter(JudgingCriteria.hackathon_id == hackathon_id).all()

@router.post("/score", response_model=ScoreResponse)
def submit_score(
    score: ScoreCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("judge"))
):
    # Check if already scored
    existing = db.query(Score).filter(
        Score.project_id == score.project_id,
        Score.criteria_id == score.criteria_id,
        Score.judge_id == current_user.id
    ).first()
    
    if existing:
        existing.score = score.score
        db.commit()
        db.refresh(existing)
        return existing
        
    new_score = Score(**score.model_dump(), judge_id=current_user.id)
    db.add(new_score)
    db.commit()
    db.refresh(new_score)
    return new_score

@router.get("/leaderboard/{hackathon_id}")
def get_leaderboard(hackathon_id: int, db: Session = Depends(get_db)):
    # Sum scores per project
    projects = db.query(Project).filter(Project.hackathon_id == hackathon_id).all()
    
    leaderboard = []
    for p in projects:
        total_score = db.query(func.sum(Score.score)).filter(Score.project_id == p.id).scalar() or 0
        leaderboard.append({
            "project_id": p.id,
            "title": p.title,
            "team_id": p.team_id,
            "total_score": total_score
        })
        
    # Sort descending
    leaderboard.sort(key=lambda x: x["total_score"], reverse=True)
    return leaderboard
