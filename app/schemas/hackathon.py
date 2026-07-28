from pydantic import BaseModel
from typing import Optional, List
from datetime import date

class HackathonBase(BaseModel):
    title: str
    description: str
    start_date: date
    end_date: date

class HackathonCreate(HackathonBase):
    pass

class HackathonResponse(HackathonBase):
    id: int
    organizer_id: int

    class Config:
        from_attributes = True
