from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True)
    email = Column(String(100), unique=True, index=True)
    password = Column(String(255))
    role = Column(String(20))  # "organizer", "participant", "judge"

    # Relationships
    hackathons = relationship("Hackathon", back_populates="organizer")
    teams_led = relationship("Team", back_populates="leader")
    team_memberships = relationship("TeamMember", back_populates="user")
    scores_given = relationship("Score", back_populates="judge")