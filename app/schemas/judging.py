from pydantic import BaseModel
from typing import List

class JudgingCriteriaBase(BaseModel):
    name: str
    max_points: int

class JudgingCriteriaCreate(JudgingCriteriaBase):
    hackathon_id: int

class JudgingCriteriaResponse(JudgingCriteriaBase):
    id: int
    hackathon_id: int

    class Config:
        from_attributes = True

class ScoreBase(BaseModel):
    score: int

class ScoreCreate(ScoreBase):
    project_id: int
    criteria_id: int

class ScoreResponse(ScoreBase):
    id: int
    project_id: int
    judge_id: int
    criteria_id: int

    class Config:
        from_attributes = True
