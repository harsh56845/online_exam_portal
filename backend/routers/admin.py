from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from models.exam import Exam
from models.question import Question
from models.result import Result
from models.user import User
from schemas.exam_schema import ExamCreate, ExamResponse
from schemas.question_schema import QuestionCreate, QuestionResponse
from schemas.result_schema import AdminResultResponse
from routers.auth import get_current_user
from typing import List

router = APIRouter(prefix="/api/admin", tags=["admin"])

def check_admin(current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Forbidden: Admin access only"
        )
    return current_user

@router.post("/exams", response_model=ExamResponse)
def create_exam(exam: ExamCreate, db: Session = Depends(get_db), _ = Depends(check_admin)):
    db_exam = Exam(title=exam.title)
    db.add(db_exam)
    db.commit()
    db.refresh(db_exam)
    return db_exam

@router.post("/questions", response_model=QuestionResponse)
def create_question(q: QuestionCreate, db: Session = Depends(get_db), _ = Depends(check_admin)):
    db_exam = db.query(Exam).filter(Exam.id == q.exam_id).first()
    if not db_exam:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Exam not found"
        )
    db_question = Question(
        exam_id=q.exam_id,
        question=q.question,
        option1=q.option1,
        option2=q.option2,
        option3=q.option3,
        option4=q.option4,
        answer=q.answer
    )
    db.add(db_question)
    db.commit()
    db.refresh(db_question)
    return db_question

@router.get("/results", response_model=List[AdminResultResponse])
def get_all_results(db: Session = Depends(get_db), _ = Depends(check_admin)):
    rows = db.query(Result, User, Exam).join(
        User, Result.student_id == User.id
    ).join(
        Exam, Result.exam_id == Exam.id
    ).order_by(Result.id.desc()).all()
    
    results = []
    for res, usr, exm in rows:
        results.append({
            "id": res.id,
            "student_name": usr.name,
            "student_email": usr.email,
            "exam_title": exm.title,
            "score": res.score
        })
    return results
