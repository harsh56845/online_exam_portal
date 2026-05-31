from pydantic import BaseModel

class ResultResponse(BaseModel):
    id: int
    student_id: int
    exam_id: int
    score: int

    class Config:
        orm_mode = True
        from_attributes = True

class LeaderboardEntry(BaseModel):
    id: int
    student_name: str
    exam_title: str
    score: int

class AdminResultResponse(BaseModel):
    id: int
    student_name: str
    student_email: str
    exam_title: str
    score: int


