# Task 2 - Express.js API for User Roles and Permissions

This project is part of the **Digitivity Solutions Assessment**.

It is a simple **Express.js REST API** that demonstrates:

- User registration
- User login with **JWT authentication**
- **Role-Based Access Control (RBAC)**
- Protected routes using middleware

---

## Features

- Register users with roles:
  - **Admin**
  - **Editor**
  - **Viewer**

- Authenticate users using **JWT**
- Restrict access to routes based on user roles
- Admin-only route to fetch all registered users

---

## Tech Stack

- **Node.js**
- **Express.js**
- **bcryptjs**
- **jsonwebtoken**
- **dotenv**
- **cors**

---

## Project Structure

```bash
backend/
├── controllers/
│   └── authController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   └── userModel.js
├── routes/
│   └── authRoutes.js
├── .env
├── package.json
└── server.js


API Endpoints
1. Register User

POST /api/register

Registers a new user with a role.

Request Body
{
  "username": "admin1",
  "password": "123456",
  "role": "Admin"
}
Sample Response
{
  "message": "User created successfully",
  "user": {
    "id": 1711900000000,
    "username": "admin1",
    "role": "Admin"
  }
}


2. Login User

POST /api/login

Authenticates a user and returns a JWT token.

Request Body
{
  "username": "admin1",
  "password": "123456"
}
Sample Response
{
  "message": "Login successful",
  "token": "YOUR_JWT_TOKEN",
  "user": {
    "id": 1711900000000,
    "username": "admin1",
    "role": "Admin"
  }
}

3. Get All Users (Admin Only)

GET /api/users

Returns all registered users.
Access is restricted to Admin users only.

Headers
Authorization: Bearer YOUR_JWT_TOKEN
Sample Response
[
  {
    "id": 1711900000000,
    "username": "admin1",
    "role": "Admin"
  },
  {
    "id": 1711900000001,
    "username": "editor1",
    "role": "Editor"
  }
]


Role	Permissions
Admin	Register/Login, View Users, Access Dashboard, Create Content
Editor	Login, Access Dashboard, Create Content
Viewer	Login, Access Dashboard only

## Setup Instructions

1. **Clone the repository**
2. **Navigate to the task folder**:
   ```bash
   cd task2
3. **Install dependencies**
4. **Configure Environment Variables**
    PORT=5000
    JWT_SECRET=digitivity_super_secret_key_123
5. **Run the server**
    npm run dev
