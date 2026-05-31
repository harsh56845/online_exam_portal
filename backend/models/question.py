from sqlalchemy import Column,Integer,String
from models.user import Base

class Question(Base):

    __tablename__ = "questions"

    id = Column(Integer, primary_key=True,index=True)

    exam_id = Column(Integer)

    question = Column(String)

    option1 = Column(String)
    option2 = Column(String)
    option3 = Column(String)
    option4 = Column(String)

    answer = Column(String)