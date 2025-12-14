# 🏋️‍♂️ FitPlanHub – Trainers & Users Fitness Platform

FitPlanHub is a **full‑stack fitness subscription platform** where **certified trainers create fitness plans** and **users can follow trainers, purchase plans, and access personalized fitness content**.
This project is built as part of a technical task to demonstrate **backend logic, database relationships, authentication, role‑based access control, and CRUD operations**.

---

## 🚀 Project Overview

FitPlanHub connects **trainers** and **users** on a single platform:

* Trainers create, update, and manage paid fitness plans
* Users explore plans, follow trainers, and subscribe to plans
* Access to plan details is controlled based on subscription status
* Personalized feed based on followed trainers

The project follows **clean separation of backend & frontend logic** and is aligned fully with the requirements provided in the task PDF.

---

## 🧩 Tech Stack

### Backend

* Python (Flask)
* SQLite (Database)
* SQLAlchemy (ORM)
* JWT Token Authentication
* Password Hashing

### Frontend

* HTML, CSS, JavaScript
* Fetch API for backend communication
* Responsive UI

### Tools

* Postman (API testing)
* Git & GitHub

---

## 📁 Project Structure

```
FITPLANHUB_TRUEIGTECH/
│
├── backend/
│   ├── __pycache__/
│   ├── instance/
│   │   └── database.db              # SQLite database
│   │
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css             # Global styles
│   │   ├── img/                      # Images & assets
│   │   └── js/
│   │       ├── auth.js               # Auth (login/signup)
│   │       ├── landing.js            # Landing page logic
│   │       ├── plan.js               # Plan details & subscribe
│   │       ├── trainer.js            # Trainer dashboard
│   │       ├── trainer_profile.js    # Trainer profile page
│   │       └── user.js               # User feed & actions
│   │
│   ├── templates/
│   │   ├── index.html                # Landing page
│   │   ├── login.html                # Login
│   │   ├── signup.html               # Signup
│   │   ├── plan.html                 # Plan details
│   │   ├── trainer.html              # Trainer dashboard
│   │   ├── trainer_profile.html      # Trainer profile
│   │   └── user.html                 # User feed
│   │
│   ├── app.py                        # Flask app entry point
│   ├── auth.py                       # Authentication routes
│   ├── users.py                      # User & trainer routes
│   ├── plans.py                      # Fitness plan APIs
│   ├── models.py                     # Database models
│   ├── db.py                         # DB configuration
│   ├── middleware.py                 # Auth & role middleware
│   ├── seeds.py                      # Seed data
│   ├── test_login.py                 # Login tests
│   ├── test_create_plan.py           # Plan tests
│   ├── postman_collection.json       # API testing collection
│   └── requirements.txt              # Python dependencies
│
└── README.md

## 🔐 Authentication & Roles

### User Types

* **User** – Can follow trainers & subscribe to plans
* **Trainer** – Can create, edit, and delete fitness plans

### Authentication Features

* Signup & login for both users and trainers
* Password hashing for security
* JWT-based token authentication
* Protected routes using middleware

---

## 🧑‍🏫 Trainer Features

* Create fitness plans
* Edit or delete own plans
* Define:

  * Title
  * Description
  * Price
  * Duration (e.g., 30 days)
* View subscribers indirectly via plans

---

## 🧑‍💻 User Features

* View all available fitness plans (preview)
* Follow / unfollow trainers
* Subscribe to fitness plans (simulated payment)
* Access full plan details after subscription
* Personalized feed based on followed trainers

---

## 📰 Personalized Feed

After login, users see:

* Fitness plans from trainers they follow
* Purchased plans clearly marked
* Trainer details with each plan

---

## 🔒 Access Control

| User Type      | Access Level               |
| -------------- | -------------------------- |
| Non‑subscriber | Title, Trainer Name, Price |
| Subscriber     | Full Plan Details          |
| Trainer        | Full CRUD on own plans     |

Conditional rendering is applied both **frontend & backend**.

---

## 🖥️ Frontend Pages

* Landing Page – Plan previews
* Login / Signup
* Trainer Dashboard – Manage plans
* Plan Details Page – Preview / Full Access
* User Feed – Personalized plans
* Trainer Profile – Follow/Unfollow & Plans

---

## ⚙️ How to Run the Project

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/FitPlanHub.git
cd FitPlanHub_TRUEiGTECH/backend
```

### 2️⃣ Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
```

### 3️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

### 4️⃣ Run the Application

```bash
python app.py
```

Server will start at:

```
http://127.0.0.1:5000
```

---

## 🧪 API Testing

* Import `postman_collection.json` into Postman
* Test authentication, plans, follow, and subscription APIs

---

## 🗄️ Database Design

* **Users** (User / Trainer)
* **FitnessPlans** (One‑to‑Many: Trainer → Plans)
* **Subscriptions** (Many‑to‑Many: Users ↔ Plans)
* **Followers** (Many‑to‑Many: Users ↔ Trainers)

Demonstrates:

* One‑to‑Many relationships
* Many‑to‑Many relationships

---

## ✅ Functional Expectations Covered

✔ Role‑based authentication
✔ CRUD operations
✔ Access control & protected routes
✔ Personalized feeds
✔ Subscription logic
✔ Clean project structure

---

## 📌 Notes

* Payment is **simulated** (no real gateway)
* Code is written manually (no AI‑generated code)
* Focused on logic clarity & database relationships

---

## 📄 License

This project is created for educational and assessment purposes.

---

## 👤 Author

**Thakur**
FitPlanHub – TRUEiGTECH Task Submission

---

⭐ If you like this project, consider giving it a star on GitHub!
