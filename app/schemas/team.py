from pydantic import BaseModel
from typing import Optional, List
from app.schemas.user import UserResponse

class TeamBase(BaseModel):
    name: str
    hackathon_id: int

class TeamCreate(TeamBase):
    pass

class TeamResponse(TeamBase):
    id: int
    leader_id: int
    members: List[UserResponse] = []

    class Config:
        from_attributes = True

class TeamMemberAdd(BaseModel):
    user_id: int
