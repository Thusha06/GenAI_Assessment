# Quick Reference & Commands

## 🚀 Starting the Application

### Terminal 1: Backend Server
```bash
cd backend
npm start
```

Output should show:
```
✅ MongoDB connected successfully
🚀 GenAI Student Assessment Backend Server
📡 Server running on http://localhost:5000
```

### Terminal 2: Frontend App
```bash
npm start
```

The app will open at `http://localhost:3000`

---

## 📦 Installation Commands

### First Time Setup
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Start MongoDB (if local)
mongod
```

### Installing New Packages
```bash
# Frontend
npm install package-name

# Backend
cd backend
npm install package-name
```

---

## 🔧 Configuration

### MongoDB Connection
Edit `backend/.env`:
```env
# Local Development
MONGODB_URI=mongodb://localhost:27017/genai-student-system

# MongoDB Atlas Cloud
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/genai-student-system
```

### API URL (Frontend)
Edit `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🧪 Testing the API

### Using Postman or cURL

**Create Student Record**
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "John Doe",
    "attendance": 85,
    "cgpa": 7.5,
    "stress": 5,
    "sleep": 7,
    "assignment": true,
    "risk": "Low",
    "aiAnalysis": "Good performance"
  }'
```

**Get All Students**
```bash
curl http://localhost:5000/api/students
```

**Get Statistics**
```bash
curl http://localhost:5000/api/students/stats/overview
```

**Health Check**
```bash
curl http://localhost:5000/api/health
```

---

## 🐛 Debugging

### Frontend Issues

**Check Console Errors**
- Press `F12` in browser
- Go to Console tab
- Look for red error messages

**Check API Calls**
- Press `F12` in browser
- Go to Network tab
- Submit form and watch requests
- Click on request to see details

**Common Frontend Errors**
```
"Failed to fetch" → Backend not running
"CORS error" → Check CORS settings
"Cannot read property" → State not initialized
```

### Backend Issues

**Check Server Logs**
- Look at Terminal 1 output
- Errors should be printed there

**MongoDB Connection Issues**
```bash
# Check if MongoDB is running
# Windows: Look for mongod process
# Mac: brew services list

# Restart MongoDB
mongod --reset
```

**Port Already in Use**
```bash
# Kill process using port 5000
netstat -ano | findstr :5000  # Windows
lsof -i :5000                  # Mac/Linux

# Or change port in backend/.env
PORT=5001
```

---

## 📚 Project Structure

```
genai-student-system/
├── src/
│   ├── App.js                    # Main component
│   ├── Login.js                  # Login page
│   ├── StudentDashboard.js       # Student form
│   ├── AdminDashboard.js         # Admin panel
│   ├── genaiLogic.js             # AI logic
│   ├── api.js                    # API client
│   ├── index.css                 # Global styles
│   └── index.js                  # React entry
│
├── backend/
│   ├── server.js                 # Express server
│   ├── package.json              # Dependencies
│   ├── .env                      # Configuration
│   ├── models/
│   │   ├── Student.js            # Schema
│   │   └── User.js               # User schema
│   └── routes/
│       ├── students.js           # Student APIs
│       └── auth.js               # Auth APIs
│
├── public/                       # Static files
├── package.json                  # Frontend deps
├── .env                          # Frontend config
├── BACKEND_SETUP.md              # Setup guide
├── ARCHITECTURE.md               # Tech details
└── README.md                     # Project overview
```

---

## 📊 Common API Calls

### Student API

| Method | Endpoint | Usage |
|--------|----------|-------|
| GET | `/students` | Fetch all with filters |
| GET | `/students/:id` | Get one record |
| POST | `/students` | Create new |
| PUT | `/students/:id` | Update record |
| DELETE | `/students/:id` | Delete record |
| GET | `/students/stats/overview` | Get stats |

### Auth API

| Method | Endpoint | Usage |
|--------|----------|-------|
| POST | `/auth/register` | Create account |
| POST | `/auth/login` | Login user |
| GET | `/auth/me` | Get user info |

---

## 🔍 Useful Queries

### MongoDB (in terminal)
```bash
# Connect to MongoDB
mongosh

# Use database
use genai-student-system

# See all students
db.students.find()

# Count records
db.students.countDocuments()

# Find students by risk
db.students.find({ risk: "High" })

# Get statistics
db.students.aggregate([{
  $group: {
    _id: "$risk",
    count: { $sum: 1 }
  }
}])

# Delete all
db.students.deleteMany({})
```

---

## 📦 npm Scripts

### Frontend
```bash
npm start          # Start dev server
npm build          # Build for production
npm test           # Run tests
npm eject          # Eject from create-react-app
```

### Backend
```bash
npm start          # Start server
npm run dev        # Start with auto-reload (if nodemon installed)
npm install        # Install dependencies
```

---

## 🌐 URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | React app |
| Backend | http://localhost:5000 | API server |
| MongoDB | localhost:27017 | Database |
| API Docs | `/api/health` | Health check |

---

## 💡 Tips & Tricks

### Clear All Data
```javascript
// In browser console
// Delete all from localStorage
localStorage.removeItem("students")

// Or via API call
fetch('http://localhost:5000/api/students')
  .then(r => r.json())
  .then(d => d.data.forEach(s => 
    fetch(`/api/students/${s._id}`, {method: 'DELETE'})
  ))
```

### Export Data to CSV
```javascript
// In browser console
const data = JSON.parse(localStorage.getItem("students"))
const csv = [Object.keys(data[0]),...data.map(r=>Object.values(r))]
console.log(csv.map(r=>r.join(",")))
```

### Check API Health
```bash
curl http://localhost:5000/api/health
```

### View MongoDB Collections
```bash
mongosh
show dbs
show collections
```

---

## 🚨 Emergency Fixes

### "Cannot connect to MongoDB"
```bash
# 1. Make sure MongoDB is running
# 2. Check connection string
# 3. Reset MongoDB
mongosh
rs.initiate()
```

### "Port 5000 is in use"
```bash
# Kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use different port
# Edit backend/.env: PORT=5001
```

### "Module not found"
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
rm -rf node_modules package-lock.json
npm install
```

### "CORS Error"
- Make sure backend is running
- Check `REACT_APP_API_URL` in `.env`
- Verify port numbers (3000 and 5000)

---

## 📞 Support Resources

| Issue | Solution |
|-------|----------|
| Can't start server | Check `npm install`, port conflicts |
| API not responding | Check backend terminal, CORS |
| Data not saving | Check MongoDB connection |
| Styles not working | Check `index.css` imported |
| Form validation fails | Check `genaiLogic.js` |

---

## 🎯 Next Steps

1. ✅ Servers running: Backend + Frontend
2. ✅ MongoDB connected: Data persisting
3. 🔲 Test all features: Forms, reports, admin panel
4. 🔲 Add authentication: User login/register
5. 🔲 Deploy to cloud: Heroku, AWS, Azure
6. 🔲 Add more features: Charts, export, notifications

---

## File Changes Made

**New Files:**
- `backend/` - Complete backend folder
- `src/api.js` - API client service
- `BACKEND_SETUP.md` - Setup guide
- `ARCHITECTURE.md` - System design
- `.env` - Frontend API configuration

**Modified Files:**
- `src/App.js` - Added navbar and logout
- `src/Login.js` - Enhanced UI with fields
- `src/StudentDashboard.js` - API integration
- `src/AdminDashboard.js` - API integration

---

**Happy Coding! 🚀**
