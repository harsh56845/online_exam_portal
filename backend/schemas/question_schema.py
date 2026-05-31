from pydantic import BaseModel

class QuestionCreate(BaseModel):
    exam_id: int
    question: str
    option1: str
    option2: str
    option3: str
    option4: str
    answer: str

class QuestionResponse(BaseModel):
    id: int
    exam_id: int
    question: str
    option1: str
    option2: str
    option3: str
    option4: str

    class Config:
        orm_mode = True
        from_attributes = True

class AnswersSubmit(BaseModel):
    answers: dict