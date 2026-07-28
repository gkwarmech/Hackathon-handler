from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class JudgingCriteria(Base):
    __tablename__ = "judging_criteria"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    max_points = Column(Integer)
    hackathon_id = Column(Integer, ForeignKey("hackathons.id"))

    hackathon = relationship("Hackathon", back_populates="criteria")
    scores = relationship("Score", back_populates="criteria")

class Score(Base):
    __tablename__ = "scores"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"))
    judge_id = Column(Integer, ForeignKey("users.id"))
    criteria_id = Column(Integer, ForeignKey("judging_criteria.id"))
    score = Column(Integer)

    project = relationship("Project", back_populates="scores")
    judge = relationship("User", back_populates="scores_given")
    criteria = relationship("JudgingCriteria", back_populates="scores")
