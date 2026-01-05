# 🚀 Backend Setup Guide

## Step-by-Step Installation

### 1. Navigate to backend folder
```powershell
cd c:\Users\Nadhir\Desktop\bank\backend
```

### 2. Install dependencies
```powershell
npm install
```

This will install:
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **cors** - Cross-origin requests
- **express-validator** - Input validation
- **dotenv** - Environment management
- **nodemon** - Development auto-reload

### 3. Ensure MongoDB is running

**Option A: Local MongoDB**
```powershell
# Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Create free account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Get connection string
- Update MONGODB_URI in .env

### 4. Start the server

**Development mode (with auto-reload):**
```powershell
npm run dev
```

**Production mode:**
```powershell
npm start
```

Expected output:
```
╔════════════════════════════════════════════╗
║   🏦 Bank Account Aggregator - Backend      ║
║   Server running on port 5000              ║
║   Environment: development                  ║
╚════════════════════════════════════════════╝
```

### 5. Test the API

Test health check endpoint:
```powershell
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Bank Aggregator API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## 📝 Environment Variables Explained

| Variable | Default | Description |
|----------|---------|-------------|
| MONGODB_URI | localhost:27017 | Database connection URL |
| PORT | 5000 | Server port |
| NODE_ENV | development | Environment mode |
| JWT_SECRET | (required) | Secret key for JWT signing |
| JWT_EXPIRE | 7d | Token expiration time |
| FRONTEND_URL | localhost:5173 | Frontend origin for CORS |
| GEMINI_API_KEY | (optional) | For AI features |

---

## 🧪 Quick Test - Create a User

```powershell
$body = @{
    firstName = "Ahmed"
    lastName = "Tounsi"
    email = "ahmed@test.com"
    password = "password123"
    confirmPassword = "password123"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/register" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body

$response.Content | ConvertFrom-Json
```

Expected response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "Ahmed",
    "lastName": "Tounsi",
    "email": "ahmed@test.com"
  }
}
```

---

## 🛑 Troubleshooting

### MongoDB Connection Failed
- Check if MongoDB is running: `mongod`
- Verify MONGODB_URI in .env
- Check firewall settings

### Port 5000 Already in Use
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Dependencies Not Installed
```powershell
# Clear npm cache and reinstall
npm cache clean --force
rm -r node_modules
npm install
```

---

## 📚 Next: Frontend Setup

After backend is running, create the React frontend:
```powershell
cd ..
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm run dev
```

---

**Backend is ready! Let's build the frontend next.** ✅
