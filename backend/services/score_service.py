from sqlalchemy.orm import Session
from models.result import Result
from models.question import Question
from models.user import User
from models.exam import Exam

def calculate_and_save_score(db: Session, student_id: int, exam_id: int, submitted_answers: dict):
    questions = db.query(Question).filter(Question.exam_id == exam_id).all()
    score = 0
    total = len(questions)
    
    for q in questions:
        submitted_ans = submitted_answers.get(str(q.id)) or submitted_answers.get(q.id)
        if submitted_ans and str(submitted_ans).strip().lower() == str(q.answer).strip().lower():
            score += 1
            
    result = Result(
        student_id=student_id,
        exam_id=exam_id,
        score=score
    )
    db.add(result)
    db.commit()
    db.refresh(result)
    
    return {
        "score": score,
        "total": total,
        "percentage": round((score / total) * 100, 2) if total > 0 else 0
    }

def get_leaderboard(db: Session):
    rows = db.query(Result, User, Exam).join(
        User, Result.student_id == User.id
    ).join(
        Exam, Result.exam_id == Exam.id
    ).order_by(Result.score.desc()).all()
    
    leaderboard = []
    for res, usr, exm in rows:
        leaderboard.append({
            "id": res.id,
            "student_name": usr.name,
            "exam_title": exm.title,
            "score": res.score
        })
    return leaderboard

