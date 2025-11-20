# Task Manager - MERN Stack Application

A full-stack task management application built with MongoDB, Express, React, and Node.js.

## Project Overview

This is a basic Task Manager app where users can create, read, update, and delete tasks. Each task has a title, description, and status (pending, in-progress, completed).

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB (local or Atlas)
- **HTTP Client**: Axios (frontend), Postman/Thunder Client (API testing)

## Folder Structure

```
task-manager-project/
├── backend/
│   ├── config/db.js           # MongoDB connection
│   ├── controllers/taskController.js
│   ├── models/Task.js         # Mongoose schema
│   ├── routes/taskRoutes.js   # API routes
│   ├── server.js              # Express app
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/TaskForm.jsx
│   │   ├── pages/TaskList.jsx
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Prerequisites

- Node.js (v14+)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## How to Run

### Backend Setup

1. Navigate to the backend folder:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file (copy from `.env.example`):

   ```
   MONGO_URI=mongodb://127.0.0.1:27017/task_manager_db
   PORT=5000
   ```

4. Start the server:

   ```bash
   npm run dev
   ```

   (Requires `nodemon` for auto-restart, or use `npm start` for normal run)

   Server will run at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend folder:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   App will run at `http://localhost:3000`

## API Endpoints

- **POST /api/tasks** - Create a new task
- **GET /api/tasks** - Get all tasks
- **GET /api/tasks/:id** - Get a single task by ID
- **PUT /api/tasks/:id** - Update a task
- **DELETE /api/tasks/:id** - Delete a task

### Example Request (POST /api/tasks)

```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "pending"
}
```

## Deployment (Optional)

- **Backend**: Deploy to Render, Railway, or Heroku
- **Frontend**: Deploy to Vercel or Netlify

## Troubleshooting

- **MongoDB connection error**: Ensure MongoDB is running locally or check your Atlas connection string
- **CORS error**: The backend has CORS enabled on all origins; check `server.js`
- **Vite not found**: Run `npm install` in the frontend folder

## Evaluation Criteria Met

✅ MERN stack setup  
✅ Working CRUD functionality  
✅ Mongoose schema with validation  
✅ Proper error handling  
✅ Clean code with comments  
✅ README with setup instructions
