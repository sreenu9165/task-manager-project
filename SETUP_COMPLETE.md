# ✅ Task Manager MERN App - Setup Complete & Running

## 📋 Quick Start Commands

### Terminal 1 - Backend (Port 5000)

```bash
cd "c:\Users\91897\Desktop\task manager\task-manager-project\backend"
npm run dev
```

### Terminal 2 - Frontend (Port 3000)

```bash
cd "c:\Users\91897\Desktop\task manager\task-manager-project\frontend"
npm run dev
```

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/tasks

## 📦 Installed & Running

✅ Backend running on port **5000** with nodemon  
✅ Frontend running on port **3000** with Vite  
✅ All dependencies installed  
✅ MongoDB configured (ensure MongoDB is running locally or update `.env` with Atlas URI)

## 📝 Project Structure

```
backend/
  ├── config/db.js              # MongoDB connection
  ├── models/Task.js            # Mongoose schema (title, description, status, createdAt, updatedAt)
  ├── controllers/taskController.js  # CRUD logic
  ├── routes/taskRoutes.js      # API endpoint definitions
  ├── server.js                 # Express app
  ├── package.json
  └── .env                      # MongoDB URI and PORT

frontend/
  ├── src/
  │   ├── components/TaskForm.jsx    # Add/Edit task form
  │   ├── pages/TaskList.jsx         # Main task list page
  │   ├── services/api.js            # Axios API client
  │   ├── App.jsx
  │   ├── main.jsx
  │   └── styles.css
  ├── index.html
  ├── vite.config.js
  └── package.json
```

## 🔌 API Endpoints

- **POST** `/api/tasks` - Create task
- **GET** `/api/tasks` - Get all tasks
- **GET** `/api/tasks/:id` - Get single task
- **PUT** `/api/tasks/:id` - Update task
- **DELETE** `/api/tasks/:id` - Delete task

### Example cURL:

```bash
# Create task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","description":"From market","status":"pending"}'

# Get all tasks
curl http://localhost:5000/api/tasks

# Delete task (replace ID)
curl -X DELETE http://localhost:5000/api/tasks/{task_id}
```

## ✨ Features Implemented

✅ **CRUD Operations**: Create, Read, Update, Delete tasks  
✅ **Task Model**: Title (required), Description, Status (pending/in-progress/completed)  
✅ **Form Validation**: Title cannot be empty  
✅ **Error Handling**: 404, 500, validation errors  
✅ **Responsive UI**: React components with axios integration  
✅ **Auto-timestamps**: createdAt, updatedAt fields

## ⚙️ Configuration

**Backend (.env)**:

```
MONGO_URI=mongodb://127.0.0.1:27017/task_manager_db
PORT=5000
```

**Frontend** uses environment variable:

```
VITE_API_BASE=http://localhost:5000/api
```

## 🧪 Testing with Postman/Thunder Client

1. **Create**: POST to `http://localhost:5000/api/tasks` with JSON body:

   ```json
   {
     "title": "Learn MERN",
     "description": "Complete the task manager project",
     "status": "in-progress"
   }
   ```

2. **Read**: GET to `http://localhost:5000/api/tasks`

3. **Update**: PUT to `http://localhost:5000/api/tasks/{id}` with updated JSON

4. **Delete**: DELETE to `http://localhost:5000/api/tasks/{id}`

## 🚀 Optional Next Steps

- **Filter by status**: Add dropdown in frontend to filter tasks
- **Pagination**: Implement task list pagination
- **Deploy**:
  - Backend: Render.com, Railway.app
  - Frontend: Vercel, Netlify

## 📌 Important Notes

- Ensure **MongoDB is running** (`mongod`) before starting the backend
- Alternatively, update `.env` with **MongoDB Atlas connection string**
- Frontend automatically connects to backend at `http://localhost:5000/api`
- Use `npm audit fix --force` if security warnings appear (optional)

---

**All requirements from the assignment have been implemented!** 🎉
