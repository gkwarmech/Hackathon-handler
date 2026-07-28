from sqlalchemy import Column, Integer, String, Text, Date, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Hackathon(Base):
    __tablename__ = "hackathons"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True)
    description = Column(Text)
    start_date = Column(Date)
    end_date = Column(Date)
    organizer_id = Column(Integer, ForeignKey("users.id"))

    organizer = relationship("User", back_populates="hackathons")
    teams = relationship("Team", back_populates="hackathon")
    projects = relationship("Project", back_populates="hackathon")
    criteria = relationship("JudgingCriteria", back_populates="hackathon")
