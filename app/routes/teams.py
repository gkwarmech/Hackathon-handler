from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.dependencies import get_db, get_current_user, require_role
from app.models.user import User
from app.models.team import Team, TeamMember
from app.models.hackathon import Hackathon
from app.schemas.team import TeamCreate, TeamResponse, TeamMemberAdd

router = APIRouter()

@router.post("/", response_model=TeamResponse)
def create_team(
    team: TeamCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("participant"))
):
    # Check if hackathon exists
    hackathon = db.query(Hackathon).filter(Hackathon.id == team.hackathon_id).first()
    if not hackathon:
        raise HTTPException(status_code=404, detail="Hackathon not found")
    
    new_team = Team(name=team.name, hackathon_id=team.hackathon_id, leader_id=current_user.id)
    db.add(new_team)
    db.commit()
    db.refresh(new_team)
    
    # Add leader as member
    member = TeamMember(team_id=new_team.id, user_id=current_user.id)
    db.add(member)
    db.commit()
    
    return new_team

@router.post("/{team_id}/join")
def join_team(
    team_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("participant"))
):
    team = db.query(Team).filter(Team.id == team_id).first()
    if not team:
        raise HTTPException(status_code=404, detail="Team not found")
        
    existing_member = db.query(TeamMember).filter(TeamMember.team_id == team_id, TeamMember.user_id == current_user.id).first()
    if existing_member:
        raise HTTPException(status_code=400, detail="Already in team")
        
    member = TeamMember(team_id=team_id, user_id=current_user.id)
    db.add(member)
    db.commit()
    return {"message": "Joined team successfully"}

@router.get("/my-teams", response_model=List[TeamResponse])
def get_my_teams(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # Get teams where user is a member
    memberships = db.query(TeamMember).filter(TeamMember.user_id == current_user.id).all()
    team_ids = [m.team_id for m in memberships]
    teams = db.query(Team).filter(Team.id.in_(team_ids)).all()
    
    # Manually populate members for response
    for team in teams:
        team_members = db.query(TeamMember).filter(TeamMember.team_id == team.id).all()
        team.members = [db.query(User).filter(User.id == tm.user_id).first() for tm in team_members]
    
    return teams
