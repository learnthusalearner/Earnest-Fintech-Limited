# Earnest Fintech Limited – Task Management System

## ⚠️ Important Note
Backend is hosted on the Render free tier. Because free instances automatically sleep after inactivity, the first API request may take **2–3 minutes** while the backend wakes up. After the server becomes active, the application works normally.

---

## Quick Start (Running Locally)

Since the deployed backend may be slow initially, running locally provides the best experience.

### 1. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create an `.env` file in the `backend` directory with the following format:
   ```env
   PORT=
   DATABASE_URL=""
   JWT_ACCESS_SECRET=""
   JWT_REFRESH_SECRET=""
   ACCESS_TOKEN_EXPIRES=""
   REFRESH_TOKEN_EXPIRES=""
   ```
3. Install dependencies and start the server:
   ```bash
   npm install
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies and start the frontend:
   ```bash
   npm install
   npm run dev
   ```

---

# Project Overview

This project is a **full‑stack Task Management System** built as part of the Earnest Fintech Limited engineering assessment.

The application allows users to securely manage their personal tasks using a modern full‑stack architecture.

Main capabilities:

• User registration and authentication
• Secure login using JWT
• Create tasks
• View all personal tasks
• Update tasks
• Delete tasks
• Protected APIs so users only access their own data

The system follows a **typical production‑style architecture** separating frontend, backend, and database layers.

---

# Tech Stack

## Frontend

React / Next.js
TypeScript
Axios
CSS / Tailwind (optional depending on implementation)

## Backend

Node.js
Express.js
TypeScript
MongoDB
JWT Authentication
bcrypt password hashing

## Deployment

Frontend: Vercel / Netlify
Backend: Render
Database: MongoDB Atlas

---

# High Level System Architecture

```mermaid
graph TD
    A[Frontend: React / Next.js] -->|REST API Calls| B(Backend: Node.js + Express)
    B -->|Mongoose ODM| C[(MongoDB Database)]
```

---

# Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant AC as Auth Controller
    participant B as bcrypt
    participant DB as MongoDB
    
    U->>AC: Register / Login
    AC->>DB: Check/Save User Data
    AC->>B: Hash & Verify Password
    AC->>U: Generate & Return JWT Token
    
    Note over U,AC: Token is stored securely in frontend<br/>and attached to future API requests.
```

---

# Backend Documentation

## Backend Folder Structure

```text
backend/
├── src/
│   ├── config/
│   │   └── db.ts
│   ├── controllers/
│   │   ├── authController.ts
│   │   └── taskController.ts
│   ├── middleware/
│   │   └── authMiddleware.ts
│   ├── models/
│   │   ├── User.ts
│   │   └── Task.ts
│   ├── routes/
│   │   ├── authRoutes.ts
│   │   └── taskRoutes.ts
│   └── utils/
│       └── hash.ts
└── server.ts
```

---

# Backend File Explanations

## `server.ts`

This is the **entry point of the backend application**.

**Responsibilities:**
- Creates Express application
- Connects to MongoDB
- Registers middleware
- Registers routes
- Starts the server

**Flow:**
`server.ts` → `connectDatabase()` → `registerRoutes()` → `app.listen()`

---

## `config/db.ts`

This file handles **MongoDB database connection**.

**Responsibilities:**
- Import mongoose
- Use environment variable for database URI
- Connect backend to MongoDB Atlas

---

# Models

Models define the **database schema using Mongoose**.

## `models/User.ts`
Defines the structure of user data.

**Typical fields:**
- `name`
- `email`
- `password`
- `createdAt`

**Purpose:**
Used by authentication controllers to create and verify users.

---

## `models/Task.ts`
Defines the structure of task documents.

**Typical fields:**
- `title`
- `description`
- `status`
- `userId` (reference to user)
- `createdAt`

**Purpose:**
Each task belongs to a specific user.

---

# Controllers

Controllers contain the **main business logic of the application**. They process requests, interact with models, and send responses.

---

## `controllers/authController.ts`

Handles authentication logic.

**Functions:**
- `registerUser()`
- `loginUser()`

**Logic performed:**
1. Validate request
2. Hash password / Compare passwords on login
3. Store user in database
4. Generate JWT token

---

## `controllers/taskController.ts`

Handles all task operations.

**Functions:**
- `createTask()`
- `getTasks()`
- `updateTask()`
- `deleteTask()`

---

# Middleware

## `middleware/authMiddleware.ts`

This middleware protects routes.

**Responsibilities:**
- Read JWT token from request header
- Verify token
- Extract user ID
- Attach user info to request object

---

# Routes

Routes map **API endpoints to controller functions**.

---

## `routes/authRoutes.ts`

Example endpoints:
- `POST /api/auth/register`
- `POST /api/auth/login`

These routes call functions in `authController`.

---

## `routes/taskRoutes.ts`

Example endpoints:
- `POST /api/tasks`
- `GET /api/tasks`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

These routes call `taskController` functions.

---

# Backend Request Flow Diagram

```mermaid
graph TD
    A[Frontend Request] --> B[Route]
    B --> C{Middleware: JWT Check}
    C -->|Invalid| D[Reject 401]
    C -->|Valid| E[Controller]
    E --> F[Model]
    F --> G[(MongoDB)]
    G --> F
    F --> E
    E --> H[Response back to frontend]
```

---

# Frontend Documentation

## Frontend Folder Structure

```text
frontend/
└── src/
    ├── app/
    │   ├── (auth)/
    │   │   ├── login/page.tsx
    │   │   └── register/page.tsx
    │   └── dashboard/
    │       └── page.tsx
    ├── components/
    │   ├── TaskCard.tsx
    │   └── Navbar.tsx
    └── lib/
        └── api.ts
        └── axios.ts
```

---

# Frontend Architecture

Frontend interacts with backend using **REST APIs**. React components handle UI while services manage API calls.

---

# Frontend File Explanations

## `pages/login.tsx`

Responsible for user login interface.

**Functions:**
- Collect email and password
- Send login request to backend
- Receive JWT token
- Store token in local storage

---

## `pages/register.tsx`

Handles new user registration.

**Responsibilities:**
- Collect user information
- Send registration request
- Redirect to login after success

---

## `pages/dashboard.tsx`

Main application page where tasks are displayed.

**Responsibilities:**
- Fetch tasks
- Render task list
- Provide create/update/delete actions

---

# Components

## `components/TaskCard.tsx`

Reusable component representing a task.

**Displays:**
- Task title
- Description
- Status
- Edit button
- Delete button

---

## `components/Navbar.tsx`

Handles application navigation.

**Typically includes:**
- Logout button
- Dashboard link

---

# API Service Layer

## `services/api.ts`

Central location for API requests.

**Responsibilities:**
- Configure Axios
- Attach JWT token to headers via Interceptors
- Handle automatic token refresh on 401 Unauthorized
- Export typed functions for API calls

**Example endpoints:**
- `getTasks()`
- `createTask()`
- `updateTask()`
- `deleteTask()`

---

# Frontend Request Flow

```mermaid
graph TD
    A[React JSX Component] -->|Calls Function| B[API Service: api.ts]
    B -->|Formats Data| C[Axios Client]
    C -->|HTTP REST| D(Backend API)
    D -->|JSON| C
    C -->|Typed TypeScript| B
    B -->|Returns State| A
```

---

# Database Design

Users Collection

Fields:

• _id
• name
• email
• password
• createdAt

Tasks Collection

Fields:

• _id
• title
• description
• status
• userId
• createdAt

Relationship:

One User → Many Tasks

---

# Security Considerations

Password hashing using bcrypt

JWT authentication for protected routes

User isolation so tasks cannot be accessed by other users

Environment variables used for secrets

---

# How to Run the Project Locally

Backend

1 Install dependencies

npm install

2 Start server

npm run dev

Frontend

1 Install dependencies

npm install

2 Start frontend

npm run dev

---

# Author

Kunal Srivastava

GitHub: [https://github.com/learnthusalearner](https://github.com/learnthusalearner)

Live: [https://earnest-fintech-limited.vercel.app](https://earnest-fintech-limited.vercel.app/login)
