# College Administration Management System (MERN)

A full-stack college administration app built with MongoDB, Express, React (Vite), and Node.js.

## Features
- Admin registration and JWT login
- Protected dashboard with live student/faculty counts
- Student CRUD: create, list, view, update, delete
- Faculty CRUD: create, list, view, update, delete
- Search, department/year filters, sorting, salary/experience range filters, and pagination
- Department overview derived from student/faculty records
- Input validation, duplicate email checks, password hashing, and centralized API errors

## Requirements
- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup

### 1. Backend
```bash
cd Backend
npm install
```
Copy `.env.example` to `.env` and set values:
```env
PORT=3004
MONGO_URI=mongodb://127.0.0.1:27017/college_management
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```
Start backend:
```bash
npm run dev
```
Health check: http://localhost:3004/api/health

### 2. Frontend
Open another terminal:
```bash
cd Frontend
npm install
```
Create `.env` from `.env.example` if needed. Start:
```bash
npm run dev
```
Open http://localhost:5173

## First use
Open Register and create the first admin account. Then log in. The application stores the JWT in localStorage and sends it with protected API requests.

## API endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile` (protected)

### Students (all protected)
- `POST /api/students`
- `GET /api/students?q=&department=&year=&sortBy=name&order=asc&page=1&limit=10`
- `GET /api/students/:id`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`

### Faculty (all protected)
- `POST /api/faculty`
- `GET /api/faculty?q=&department=&sortBy=name&order=asc&page=1&limit=10&minExperience=&maxExperience=`
- `GET /api/faculty/:id`
- `PUT /api/faculty/:id`
- `DELETE /api/faculty/:id`

### Dashboard and departments
- `GET /api/dashboard/stats` (protected)
- `GET /api/departments` (protected)

## Notes
- Student and faculty email addresses must be unique within their respective collections.
- Admin passwords are hashed with bcrypt.
- This starter project does not include production deployment, email verification, password reset, or role-based multi-user permissions. Configure secure secrets and HTTPS before deployment.
