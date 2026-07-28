from pydantic import BaseModel
from typing import Optional

class ProjectBase(BaseModel):
    title: str
    description: str
    github_url: Optional[str] = None
    live_url: Optional[str] = None

class ProjectCreate(ProjectBase):
    team_id: int
    hackathon_id: int

class ProjectResponse(ProjectBase):
    id: int
    team_id: int
    hackathon_id: int

    class Config:
        from_attributes = True
