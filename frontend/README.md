# Simple Login App (Admin/Customer)

## Overview

React frontend + Express backend + Postgres database.
Users can SignUp and SignIn as either Admin or Customer.
Passwords are hashed with bcrypt before storing in Postgres.
No sessions/JWT (per assignment requirements).

## Tech Stack

- Frontend: React + Vite
- Backend: Node + Express
- DB: PostgreSQL
- Password Hashing: bcrypt

## Setup Instructions

### 1) Database

Create DB and run schema:

- createdb auth_app
- psql -d auth_app -f backend/db/schema.sql

### 2) Backend

cd backend
npm install
Create backend/.env:
DATABASE_URL=postgresql://USER:PASS@localhost:5432/auth_app
PORT=3000
npm start

### 3) Frontend

cd frontend
npm install
npm run dev

## How to Use

1. Go to http://localhost:5173
2. Sign Up (choose role)
3. Switch to Sign In
4. Log in and observe role-based message

## API Endpoints

- POST /signup
- POST /signin

## Notes on AI Usage

- Used AI to plan folder structure and route contracts.
- Used AI to draft initial Express route handlers and refine error handling.
- All generated code was reviewed and integrated manually.
