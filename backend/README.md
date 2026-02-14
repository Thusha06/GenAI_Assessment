# GenAI Student Assessment System - Backend Setup Guide

## Overview
This is a Node.js/Express backend server for the GenAI Student Assessment System. It provides REST APIs for managing student assessment data with MongoDB persistence.

## Prerequisites
- Node.js 14+ and npm
- MongoDB server running (local or cloud)
- Git (optional)

## Installation

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Edit `.env` file with your MongoDB connection string:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/genai-student-system
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

### 3. Start MongoDB
**Windows:**
```bash
mongod
```

**Or use MongoDB Atlas (Cloud):**
Replace `MONGODB_URI` in `.env` with your Atlas connection string:
```
mongodb+srv://username:password@cluster.mongodb.net/genai-student-system?retryWrites=true&w=majority
```

### 4. Start the Backend Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

Expected output:
```
🚀 GenAI Student Assessment Backend Server
📡 Server running on http://localhost:5000
🔗 MongoDB: mongodb://localhost:27017/genai-student-system
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## API Endpoints

### Students
- `GET /api/students` - Get all students (with filters)
  - Query params: `risk`, `userName`, `sort`
- `GET /api/students/:id` - Get single student
- `POST /api/students` - Create new student record
- `PUT /api/students/:id` - Update student record
- `DELETE /api/students/:id` - Delete student record
- `GET /api/students/stats/overview` - Get statistics

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Health Check
- `GET /api/health` - Server health check

## Database Schema

### Student Collection
```javascript
{
  userName: String,
  email: String,
  attendance: Number (0-100),
  cgpa: Number (0-10),
  stress: Number (1-10),
  sleep: Number (0-12),
  assignment: Boolean,
  risk: String (Low, Medium, High),
  aiAnalysis: String,
  status: String (pending, reviewed, resolved),
  submittedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### User Collection
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  role: String (student, admin),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Frontend Configuration
Make sure the frontend's `.env` file points to the backend:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` command
- Check connection string in `.env`
- Verify port 27017 is available

### CORS Error
- The backend has CORS enabled by default
- Frontend should be running on `http://localhost:3000`
- Adjust CORS settings in `server.js` if needed

### Port Already in Use
- Change PORT in `.env` file
- Or kill the process using port 5000

## Production Deployment
1. Change `NODE_ENV` to `production` in `.env`
2. Generate a strong JWT_SECRET
3. Use a cloud MongoDB (MongoDB Atlas)
4. Deploy to services like Heroku, AWS, or Azure
5. Update frontend `REACT_APP_API_URL` to production backend URL

## Development
```bash
npm run dev          # Start with nodemon
npm start           # Start normally
```

## Support
For issues or questions, refer to server logs and API response messages.
