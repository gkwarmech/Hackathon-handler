from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True)
    description = Column(Text)
    github_url = Column(String(255), nullable=True)
    live_url = Column(String(255), nullable=True)
    team_id = Column(Integer, ForeignKey("teams.id"))
    hackathon_id = Column(Integer, ForeignKey("hackathons.id"))

    team = relationship("Team", back_populates="projects")
    hackathon = relationship("Hackathon", back_populates="projects")
    scores = relationship("Score", back_populates="project")
