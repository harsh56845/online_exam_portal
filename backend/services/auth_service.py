from sqlalchemy.orm import Session
from models.user import User
from utils.hash import hash_password

def authenticate_user(db: Session, email: str, password: str) -> User:
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return None
    if user.password == hash_password(password):
        return user
    return None

def create_user(db: Session, name: str, email: str, password: str) -> User:
    existing = db.query(User).filter(User.email == email).first()
    if existing:
        return None
    new_user = User(
        name=name,
        email=email,
        password=hash_password(password),
        role="student"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

