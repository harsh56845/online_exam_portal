from sqlalchemy import Column,Integer,String
from models.user import Base

class Exam(Base):

    __tablename__ = "exams"

    id = Column(Integer, primary_key=True,index=True)

    title = Column(String)