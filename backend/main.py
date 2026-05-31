import os
from fastapi import FastAPI
from fastapi.responses import RedirectResponse
from fastapi.staticfiles import StaticFiles
from database import engine, SessionLocal

from models.user import Base
from models.exam import Exam
from models.question import Question
from models.result import Result

from routers import auth, student, result, admin

# Resolve paths dynamically relative to this file's directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "frontend"))
STATIC_DIR = os.path.join(FRONTEND_DIR, "static")
TEMPLATES_DIR = os.path.join(FRONTEND_DIR, "templates")

# Initialize database schema (creates tables if they don't exist)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Online Exam Platform")

# Mount frontend files
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
app.mount("/templates", StaticFiles(directory=TEMPLATES_DIR), name="templates")

# Register routers
app.include_router(auth.router)
app.include_router(student.router)
app.include_router(result.router)
app.include_router(admin.router)

@app.get("/")
def read_root():
    return RedirectResponse(url="/templates/login.html")

def seed_data():
    db = SessionLocal()
    try:
        # Seed Administrator
        from models.user import User
        from utils.hash import hash_password
        admin_user = db.query(User).filter(User.role == "admin").first()
        if not admin_user:
            admin_user = User(
                name="System Administrator",
                email="admin@example.com",
                password=hash_password("adminpassword"),
                role="admin"
            )
            db.add(admin_user)
            db.commit()
            print("Admin user seeded successfully!")

        if db.query(Exam).count() == 0:

            print("Seeding database...")
            
            # Python Basics Exam
            python_exam = Exam(title="Python Basics Exam")
            db.add(python_exam)
            db.commit()
            db.refresh(python_exam)
            
            # Add Questions
            q1 = Question(
                exam_id=python_exam.id,
                question="What is the correct syntax to output 'Hello World' in Python?",
                option1='print("Hello World")',
                option2="print 'Hello World'",
                option3='echo("Hello World")',
                option4='print_line("Hello World")',
                answer='print("Hello World")'
            )
            q2 = Question(
                exam_id=python_exam.id,
                question="Which variable name is invalid in Python?",
                option1="_myvar",
                option2="my_var",
                option3="2myvar",
                option4="myVar",
                answer="2myvar"
            )
            q3 = Question(
                exam_id=python_exam.id,
                question="How do you insert comments in Python code?",
                option1="// this is a comment",
                option2="# this is a comment",
                option3="/* this is a comment */",
                option4="<!-- this is a comment -->",
                answer="# this is a comment"
            )
            q4 = Question(
                exam_id=python_exam.id,
                question="What is the correct extension for Python files?",
                option1=".py",
                option2=".pyt",
                option3=".python",
                option4=".pyc",
                answer=".py"
            )
            q5 = Question(
                exam_id=python_exam.id,
                question="Which operator is used to multiply numbers in Python?",
                option1="x",
                option2="*",
                option3="^",
                option4="%",
                answer="*"
            )
            
            # DBMS Exam
            dbms_exam = Exam(title="DBMS Exam")
            db.add(dbms_exam)
            db.commit()
            db.refresh(dbms_exam)
            
            # Add Questions
            q6 = Question(
                exam_id=dbms_exam.id,
                question="What does SQL stand for?",
                option1="Strong Query Language",
                option2="Structured Query Language",
                option3="Simple Query Language",
                option4="Schemed Query Language",
                answer="Structured Query Language"
            )
            q7 = Question(
                exam_id=dbms_exam.id,
                question="Which SQL statement is used to extract data from a database?",
                option1="EXTRACT",
                option2="GET",
                option3="SELECT",
                option4="OPEN",
                answer="SELECT"
            )
            q8 = Question(
                exam_id=dbms_exam.id,
                question="Which SQL statement is used to update data in a database?",
                option1="SAVE",
                option2="MODIFY",
                option3="UPDATE",
                option4="ALTER",
                answer="UPDATE"
            )
            q9 = Question(
                exam_id=dbms_exam.id,
                question="Which constraint ensures that all values in a column are unique?",
                option1="NOT NULL",
                option2="UNIQUE",
                option3="PRIMARY KEY",
                option4="CHECK",
                answer="UNIQUE"
            )
            q10 = Question(
                exam_id=dbms_exam.id,
                question="What is a primary key?",
                option1="A unique identifier for a row",
                option2="A foreign key",
                option3="A text column",
                option4="An index",
                answer="A unique identifier for a row"
            )
            
            db.add_all([q1, q2, q3, q4, q5, q6, q7, q8, q9, q10])
            db.commit()
            print("Database seeded successfully!")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

seed_data()
