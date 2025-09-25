# FastAPI Backend Structure

- `main.py`: FastAPI app entry point
- `models.py`: SQLAlchemy models for User and Task
- `schemas.py`: Pydantic schemas for request/response
- `crud.py`: CRUD operations for users and tasks
- `auth.py`: Password hashing and JWT token functions
- `database.py`: Database connection and session

## Setup
1. Install dependencies: `pip install -r requirements.txt`
2. Run the app: `uvicorn app.main:app --reload`
3. API docs: `http://localhost:8000/docs`
