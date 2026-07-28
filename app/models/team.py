from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Team(Base):
    __tablename__ = "teams"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), index=True)
    hackathon_id = Column(Integer, ForeignKey("hackathons.id"))
    leader_id = Column(Integer, ForeignKey("users.id"))

    hackathon = relationship("Hackathon", back_populates="teams")
    leader = relationship("User", back_populates="teams_led")
    members = relationship("TeamMember", back_populates="team")
    projects = relationship("Project", back_populates="team")

class TeamMember(Base):
    __tablename__ = "team_members"

    id = Column(Integer, primary_key=True, index=True)
    team_id = Column(Integer, ForeignKey("teams.id"))
    user_id = Column(Integer, ForeignKey("users.id"))

    team = relationship("Team", back_populates="members")
    user = relationship("User", back_populates="team_memberships")
