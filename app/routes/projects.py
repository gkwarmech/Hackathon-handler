from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.dependencies import get_db, require_role
from app.models.user import User
from app.models.project import Project
from app.models.team import Team
from app.schemas.project import ProjectCreate, ProjectResponse

router = APIRouter()

@router.post("/", response_model=ProjectResponse)
def submit_project(
    project: ProjectCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("participant"))
):
    # Verify user is leader of the team
    team = db.query(Team).filter(Team.id == project.team_id).first()
    if not team:
        raise HTTPException(status_code=404, detail="Team not found")
    if team.leader_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only team leader can submit project")
        
    new_project = Project(**project.model_dump())
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    return new_project

@router.get("/hackathon/{hackathon_id}", response_model=List[ProjectResponse])
def get_projects_by_hackathon(hackathon_id: int, db: Session = Depends(get_db)):
    return db.query(Project).filter(Project.hackathon_id == hackathon_id).all()
