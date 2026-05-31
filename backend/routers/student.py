from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from schemas.exam_schema import ExamResponse
from schemas.question_schema import QuestionResponse
from services.exam_service import get_all_exams, get_exam_questions
from typing import List

router = APIRouter(prefix="/api", tags=["student"])

@router.get("/exams", response_model=List[ExamResponse])
def list_exams(db: Session = Depends(get_db)):
    return get_all_exams(db)

@router.get("/exams/{exam_id}/questions", response_model=List[QuestionResponse])
def get_questions(exam_id: int, db: Session = Depends(get_db)):
    questions = get_exam_questions(db, exam_id)
    if not questions:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No questions found for this exam"
        )
    return questions

