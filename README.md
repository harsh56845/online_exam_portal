# 🎓 Online Exam Platform

A lightweight, secure, and modern web application for conducting and managing student assessments. Built with a FastAPI backend, SQLAlchemy ORM, a SQLite database, and an interactive frontend with smooth styling and responsive controls.

---

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

---

> [!IMPORTANT]  
> ### 🔑 Default Administrator Credentials
> Access the **Admin Control Panel** to create exams, questions, and view student marks:
> * **Portal Mode:** Click the **Admin Login** tab on the login screen
> * **Admin Email:** `admin@example.com`
> * **Admin Password:** `adminpassword`
> 
> *To log in as a student, register a new account instantly using the **Student Login** tab on the login screen.*

---

## 📌 Table of Contents
1. [Screenshots Overview](#-screenshots-overview)
2. [Core Architecture & System Flow](#-core-architecture--system-flow)
3. [User Walkthrough Guides](#-user-walkthrough-guides)
4. [Key Features](#-key-features)
5. [Project Directory Layout](#-project-directory-layout)
6. [Installation & Setup](#-installation--setup)
7. [API Specifications](#-api-specifications)
8. [Database Inspection (VS Code)](#-database-inspection-vs-code)
9. [Troubleshooting Guide](#-troubleshooting-guide)

---

## 📸 Screenshots Overview

### 1. Unified Login Portal
Student login page and administrator login tab.
![Student Login Screen](screenshots/Student_login_page.png)
![Admin Login Screen](screenshots/admin_login.png)

### 2. Interactive Student Dashboard
Responsive grid displaying available exams, total question counts, and navigation.
![Student Dashboard](screenshots/student_dashboard.png)

### 3. Administrator Control Panel
Add exams, create questions, and review real student score logs.
![Admin Control Panel](screenshots/admin_control_panel.png)

### 4. Global Leaderboard
Real-time student rankings showing score achievements.
![Platform Leaderboard](screenshots/platform_leaderboard.png)


---

## ⚙️ Core Architecture & System Flow

### Stateless Authentication Check
```
  [ Student / Admin ]
          │
          │ (POST /api/auth/login)
          ▼
    [ Hash password ]
          │
          ▼
   [ Match Database ] ──(Success)──► [ Generate Base64 Token ]
          │                                      │
       (Fail)                                    ▼
          │                            [ Saved in localStorage ]
          ▼                                      │
   [ Show Alert ]                      [ Sent in Bearer Header ]
```

### Secure Grading Flow
```
   [ Browser Client ]                     [ FastAPI Server ]
           │                                      │
           │ 1. GET /questions                    │
           ├─────────────────────────────────────►│ (Omit answers column)
           │◄─────────────────────────────────────┤
           │ 2. Returns questions without answers  │
           │                                      │
           │ 3. Submit choice map                 │
           ├─────────────────────────────────────►│ (Grade against DB)
           │◄─────────────────────────────────────┤ (Commit results)
           │ 4. Score scorecard returned          │
```

---

## 📖 User Walkthrough Guides

### 🛠️ Administrator Walkthrough (How to Manage Exams)
1. **Login:** Open `http://127.0.0.1:8001/`, click the **Admin Login** tab, enter the admin email and password, and click **Login**.
2. **Create an Exam:** 
   - Locate the **Create New Exam** form.
   - Enter an exam title (e.g. `General Knowledge`) and click **Create Exam**.
3. **Add Questions:**
   - Locate the **Add Exam Question** form.
   - Select the target exam from the dropdown menu (e.g. `General Knowledge` which you just created).
   - Enter the question text, Option 1, Option 2, Option 3, and Option 4.
   - In **Correct Answer Value**, type the *exact option text* matching the correct choice (e.g. if Option 3 text is `Paris`, type `Paris`). Click **Add Question**.
4. **Inspect Submissions:** Check the **Student Performance & Logs** table at the top of your dashboard to view student details and marks.

### 🎓 Student Walkthrough (How to Take Exams)
1. **Onboard:** Go to the login page, select the **Student Login** tab, click **Register Here**, create an account, and log in.
2. **Start Exam:** Locate an exam card on your dashboard (e.g. `Python Basics Exam` or `General Knowledge`) and click **Start Exam**.
3. **Answer Questions:** Choose your answers by clicking the round options. The card borders will highlight in violet to indicate selection.
4. **Submit & Score:** Click **Submit Exam** at the bottom of the page. You will immediately be redirected to a custom **Results Scorecard** displaying your score, percentage rate, and evaluation feedback.
5. **View Leaderboard:** Click **View Leaderboard** to see your ranking and score compared to other students.

---

## 🚀 Key Features

* **🛡️ Secure Server-Side Grading:** Correct answers are never sent to the browser, blocking source code inspection or network body sniffing cheats.
* **🔑 Role-Based Authorization:** Checks header tokens using standard FastAPI HTTPBearer dependencies to secure student and admin resource sets.
* **📊 Analytics & Attempts Feed:** Administrators can track scores, names, and emails of all students completing exams.
* **📈 Rankings Leaderboard:** Compiles attempts data dynamically, sorting students from highest score to lowest with rank badges (🥇, 🥈, 🥉).
* **⚡ Zero-Build Frontend:** Runs directly in the browser using static templates, bypassing complex compiler phases, node modules setup, or CORS blocks.
* **✨ Modern UI design:** Powered by Google Inter Fonts, glassmorphism card highlights, violet gradient headers, and smooth button hover translations.

---

## 📁 Project Directory Layout

```
online_exam_platform_antiGravity/
├── backend/
│   ├── main.py              # Entry point, router registries, and database cold-seeds
│   ├── database.py          # SQLAlchemy SQLite connection setup & get_db generators
│   ├── requirements.txt     # Uvicorn, FastAPI, SQLAlchemy, and Pydantic versions
│   ├── models/              # Declarative database model classes (User, Exam, Question, Result)
│   ├── schemas/             # Pydantic schema request/response validators
│   ├── routers/             # Endpoint routing files (auth, student, result, admin)
│   ├── services/            # Pure business logic modules (hashing, grading, joins)
│   └── utils/               # Token handlers and crypt hashing scripts
├── screenshots/             # Live application screenshots
├── documentation.txt        # Detailed architecture guide & 14-Question Interview Prep Manual
└── frontend/
    ├── templates/           # Static HTML page templates (dashboard, exam, leaderboard, admin)
    └── static/
        ├── css/style.css    # Premium CSS design properties
        └── js/              # Dynamic frontend scripting files
```

---

## 💻 Installation & Setup

Follow these steps to run the platform locally on your machine:

### 1. Install Dependencies
Open your terminal, navigate to the `backend` folder, and run:
```bash
cd backend
python3 -m pip install -r requirements.txt
```

### 2. Start the Server
Start the Uvicorn ASGI server with hot-reload enabled:
```bash
python3 -m uvicorn main:app --host 127.0.0.1 --port 8001 --reload
```
*Note: SQLite tables and initial seed data (default exams and administrator) are generated automatically on startup if they do not exist.*

### 3. Launch the Application
Open your browser and navigate to:
👉 **[http://127.0.0.1:8001/](http://127.0.0.1:8001/)**

---

## 🔌 API Specifications

<details>
<summary><b>🔐 Authentication Routes</b> (click to expand)</summary>

### Register Student
* **Verb/Path:** `POST /api/auth/register`
* **Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "securepassword"
  }
  ```
* **Success Response (200):** Registered User profile object (password hash excluded).

### Login Portal
* **Verb/Path:** `POST /api/auth/login`
* **Body:**
  ```json
  {
    "email": "jane@example.com",
    "password": "securepassword"
  }
  ```
* **Success Response (200):**
  ```json
  {
    "access_token": "eyJpZCI6IDEsICJlbWF...",
    "token_type": "bearer",
    "user": {
      "id": 2,
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "student"
    }
  }
  ```
</details>

<details>
<summary><b>📖 Student & Exam Routes</b> (click to expand)</summary>

### Fetch Exams List
* **Verb/Path:** `GET /api/exams`
* **Headers:** `Authorization: Bearer <token>`
* **Success Response (200):**
  ```json
  [
    {
      "id": 1,
      "title": "Python Basics Exam",
      "question_count": 5
    }
  ]
  ```

### Fetch Exam Questions
* **Verb/Path:** `GET /api/exams/{exam_id}/questions`
* **Headers:** `Authorization: Bearer <token>`
* **Success Response (200):** Lists question card structures, excluding correct answers.

### Submit Exam for Grading
* **Verb/Path:** `POST /api/exams/{exam_id}/submit`
* **Headers:** `Authorization: Bearer <token>`
* **Body:**
  ```json
  {
    "answers": {
      "1": "print(\"Hello World\")",
      "2": "2myvar"
    }
  }
  ```
* **Success Response (200):**
  ```json
  {
    "score": 2,
    "total": 5,
    "percentage": 40.0
  }
  ```
</details>

<details>
<summary><b>🛠️ Administrator Control Routes</b> (click to expand)</summary>

### Create Exam
* **Verb/Path:** `POST /api/admin/exams`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Body:** `{"title": "Git Basics"}`

### Create Question
* **Verb/Path:** `POST /api/admin/questions`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Body:**
  ```json
  {
    "exam_id": 1,
    "question": "Choose correct syntax...",
    "option1": "...",
    "option2": "...",
    "option3": "...",
    "option4": "...",
    "answer": "Option 1 Text"
  }
  ```

### View Attempt Logs
* **Verb/Path:** `GET /api/admin/results`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Success Response (200):** Lists names, emails, exam names, and scores of all student submissions.
</details>

---

## 🗄️ Database Inspection (VS Code)

To view the live data inside your local SQLite database (`database.db`) directly in VS Code:
1. Go to the VS Code Extensions panel (`Cmd + Shift + X` on Mac).
2. Search and install **`SQLite Viewer`** (by *Florian Klampfer*).
3. Open the `backend/` folder inside your VS Code Explorer.
4. **Double-click** the **`database.db`** file.
5. You can inspect tables like `users` (to see SHA-256 hashed password values), `exams`, `questions`, and student marks recorded in `results`.

---

## 🔧 Troubleshooting Guide

### Issue: "Address already in use" Error on Port 8000/8001
* **Cause:** Another application is already using the port.
* **Fix:** Change the port parameter in the launch command to a free port (e.g. `8080`):
  ```bash
  python3 -m uvicorn main:app --host 127.0.0.1 --port 8080 --reload
  ```

### Issue: Database seeding does not update after changes
* **Cause:** The database exists and has already run its initial seeding.
* **Fix:** Delete the `database.db` file inside the `backend` folder and restart Uvicorn. The schema and seeded data will be cleanly generated again.
