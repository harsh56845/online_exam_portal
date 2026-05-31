from sqlalchemy.orm import Session
from models.exam import Exam
from models.question import Question

def get_all_exams(db: Session):
    exams = db.query(Exam).all()
    result = []
    for exam in exams:
        count = db.query(Question).filter(Question.exam_id == exam.id).count()
        result.append({
            "id": exam.id,
            "title": exam.title,
            "question_count": count
        })
    return result

def get_exam_questions(db: Session, exam_id: int):
    return db.query(Question).filter(Question.exam_id == exam_id).all()

