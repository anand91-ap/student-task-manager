# StudyTrack — Student Task Manager (MERN Stack)

A task manager built for students to track assignments/study tasks by subject, due date, and priority — with a live stats dashboard. Built with React, Express, MongoDB, and Tailwind CSS.

---

## Folder Structure
```
student-task-manager/
├── client/     → React + Vite + Tailwind frontend
└── server/     → Express + MongoDB backend
```

## Libraries Used (Frontend)
- **Tailwind CSS** — styling
- **Recharts** — dashboard pie/bar charts
- **react-hot-toast** — success/error notifications
- **react-icons** — icons
- **dayjs** — date formatting
- **axios** + **react-router-dom** — API calls & routing

---

## Prerequisites
1. **Node.js** (v18+) — check with `node -v`
2. **MongoDB Atlas** free account — [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) → create a free cluster → copy connection string

---

## Setup & Run — Step by Step

### 1. Backend
```bash
cd server
npm install
```
Create `.env` in `server/` (copy from `.env.example`):
```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=any_long_random_string
CLIENT_URL=http://localhost:5173
```
```bash
npm run dev
```
Should show `MongoDB connected` and `Server running on port 5000`.

### 2. Frontend (new terminal)
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173`.

### 3. Using the App
1. Sign up → creates your account in MongoDB
2. Click **Add Task** → fill title, subject, due date, priority
3. Dashboard shows live charts: total tasks, status breakdown, priority breakdown, overdue count
4. Change a task's status from the dropdown on its card — charts update instantly
5. Filter tasks by status/priority using the dropdowns above the task grid
6. Edit/delete tasks using the icons on each card

---

## Common Issues

| Problem | Fix |
|---|---|
| "MongoDB connection error" | Check `MONGO_URI`, whitelist your IP in Atlas → Network Access → Allow from anywhere |
| CORS error | Make sure `CLIENT_URL` in server `.env` matches frontend URL |
| Charts not updating | Make sure `loadStats()` runs after every create/update/delete (already wired in Dashboard.jsx) |

---

## For Your Project Report
- **Architecture:** React SPA → Express REST API → MongoDB
- **Auth:** JWT stored in localStorage, attached via Axios interceptor
- **Key concepts demonstrated:** REST CRUD APIs, JWT auth, MongoDB aggregation-style stats (computed server-side), controlled forms, reusable React components, data visualization with Recharts, protected routes

## Suggested Extensions
- Calendar/week view of tasks
- Email/browser reminders for due tasks
- Subject-wise progress bar
- Dark mode toggle
