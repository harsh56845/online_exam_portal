from sqlalchemy import Column,Integer
from models.user import Base

class Result(Base):

    __tablename__ = "results"

    id = Column(Integer, primary_key=True,index=True)

    student_id = Column(Integer)

    exam_id = Column(Integer)

    score = Column(Integer)