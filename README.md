# 📝 Task Manager

A full-stack **MERN Task Manager** that enables users to securely manage their daily tasks with authentication, task prioritization, and CRUD operations.

## 🚀 Features
- 🔐 JWT Authentication
- 👤 User Registration & Login
- ➕ Create Tasks
- ✏️ Update Tasks
- 🗑️ Delete Tasks
- 📌 Set Task Priority & Status
- 📱 Responsive UI

## 🛠️ Tech Stack
**Frontend:** React, Vite, Axios, React Router, CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

**Authentication:** JWT, bcrypt.js

**Deployment:** Vercel, Render

## 📚 What I Learned
- Building a full-stack MERN application
- Creating REST APIs with Express
- Implementing JWT authentication
- Managing MongoDB with Mongoose
- Connecting frontend and backend using Axios
- Handling CORS, environment variables, and deployment

## ⚙️ Run Locally

### 1. Clone the repository
```bash
git clone <repository-url>
cd task-manager
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
CLIENT_ORIGIN=http://localhost:5173
```

Start the server:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open:

```
http://localhost:5173
```

## 🌐 Live Demo

**Frontend:** https://task-manager-neon-nine-49.vercel.app

---

⭐ If you found this project helpful, consider giving it a star!
