from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from schemas.question_schema import AnswersSubmit
from schemas.result_schema import LeaderboardEntry
from services.score_service import calculate_and_save_score, get_leaderboard
from routers.auth import get_current_user
from typing import List

router = APIRouter(prefix="/api", tags=["result"])

@router.post("/exams/{exam_id}/submit")
def submit_exam(
    exam_id: int, 
    payload: AnswersSubmit, 
    db: Session = Depends(get_db), 
    current_user: dict = Depends(get_current_user)
):
    student_id = current_user.get("id")
    result = calculate_and_save_score(db, student_id, exam_id, payload.answers)
    return result

@router.get("/results/leaderboard", response_model=List[LeaderboardEntry])
def list_leaderboard(db: Session = Depends(get_db)):
    return get_leaderboard(db)

