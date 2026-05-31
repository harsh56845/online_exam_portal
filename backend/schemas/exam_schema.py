from pydantic import BaseModel

class ExamCreate(BaseModel):
    title: str

class ExamResponse(BaseModel):
    id: int
    title: str
    question_count: int = 0

    class Config:
        orm_mode = True
        from_attributes = True