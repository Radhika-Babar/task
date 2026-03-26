# 🚀 Task Management System (Full Stack)

## 📌 Overview
A full-stack task management application with authentication and role-based access.

## 🛠 Tech Stack
- Backend: Node.js, Express.js, MongoDB
- Frontend: React.js (Vite)
- Auth: JWT, bcrypt

## 🔐 Features
- User Registration & Login
- JWT Authentication
- Role-based Access (Admin/User)
- CRUD Operations for Tasks
- Protected Routes
- Error Handling

## 📡 API Endpoints

### Auth
- POST /api/v1/auth/register
- POST /api/v1/auth/login

### Tasks
- GET /api/v1/tasks
- POST /api/v1/tasks
- PUT /api/v1/tasks/:id
- DELETE /api/v1/tasks/:id

## ⚙️ Setup Instructions

### Backend
```bash
cd backend
npm install
npm run dev

## 📈 Scalability

- Modular architecture (controller-service pattern)
- Can be extended to microservices
- JWT-based stateless authentication
- Future support for Redis caching
- Can be deployed using Docker & load balancers

## 📬 API Documentation
Postman collection is included in the repository.
https://documenter.getpostman.com/view/42680890/2sBXikoBSg

![API Page](./images/task1.png)
![API Page](./images/task2.png)
![API Page](./images/task3.png)
![API Page](./images/task4.png)
![API Page](./images/task5.png)
![API Page](./images/task6.png)
![API Page](./images/task7.png)
![API Page](./images/task8.png)
![API Page](./images/task9.png)
