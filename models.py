from sqlalchemy import Column, Integer, String
from database import Base

class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    activity = Column(String)
    hours = Column(Integer)