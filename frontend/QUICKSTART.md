# ⚡ Quick Start Guide

Get the Bank Aggregator application running in 5 minutes.

## 🎯 5-Minute Setup

### Step 1: Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
✅ Backend running on `http://localhost:5000`

### Step 2: Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
✅ Frontend running on `http://localhost:5173`

### Step 3: Open Browser
Navigate to: `http://localhost:5173`

### Step 4: Create Account
1. Click **Register** on the login page
2. Fill in your details
3. Click **Register**

### Step 5: Login
1. Enter your email and password
2. Click **Login**
3. Welcome to your dashboard! 🎉

---

## 🏦 Using the Application

### Add a Bank Account

1. Go to **Dashboard** (📊 button in navbar)
2. Click **+ Add Bank**
3. Select a bank from dropdown:
   - BNA
   - ATB
   - BIAT
   - Amen Bank
   - UIB
   - Sandbox Bank
4. Enter Institution ID: `INST_001`
5. Enter Access Token: `TOKEN_001`
6. Click **Connect Bank**

✅ Your accounts will appear in the Accounts section

### View Transactions

1. Click **Transactions** (💳 button in navbar)
2. Filter by type: All, Debit, Credit
3. See transaction details with dates and amounts

### Manage Categories

1. Click **Categories** (📁 button in navbar)
2. Click **+ Add Category**
3. Enter category name, icon, and color
4. Click **Create Category**

### Logout

1. Click your name in top-right
2. Click **Logout**

---

## 🔧 Common Commands

```bash
# Start development servers
npm run dev

# Build for production
npm run build

# Check for TypeScript errors
npm run type-check

# View production build
npm run preview

# Clean installation
rm -rf node_modules package-lock.json
npm install
```

---

## 📊 Test Data

### Default Test User
```
Email: test@example.com
Password: password123
```

### Test Banks
Use these for testing bank connections:
| Bank | ID | Token |
|------|-----|-------|
| BNA | INST_001 | TOKEN_001 |
| ATB | INST_002 | TOKEN_002 |
| BIAT | INST_003 | TOKEN_003 |

---

## 🐛 Troubleshooting

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Can't connect to backend
```bash
# Check backend is running
# Terminal should show: "Server running on http://localhost:5000"

# If not, start backend:
cd ../backend
npm run dev
```

### Port 5173 in use
Vite will automatically use the next available port (5174, 5175, etc.)

### Styling looks broken
```bash
# Rebuild Tailwind styles
npm run build
```

---

## 📁 Project Structure

```
bank/
├── backend/              # Node.js/Express API
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   └── controllers/     # Business logic
│
└── frontend/            # React application
    ├── src/
    │   ├── pages/       # Page components
    │   ├── components/  # Reusable components
    │   ├── services/    # API client
    │   └── context/     # State management
    └── public/          # Static files
```

---

## 🔐 Authentication Flow

1. **Register** → Create new account with email/password
2. **Login** → Receive JWT token
3. **Token** → Stored in localStorage
4. **Requests** → Token automatically included in API calls
5. **Protected Routes** → Redirect to login if no token
6. **Logout** → Clear token and redirect to login

---

## 🚀 Next Steps

### Immediate Tasks
- [ ] Run both backend and frontend
- [ ] Create a test account
- [ ] Connect a bank account
- [ ] View your transactions
- [ ] Create a custom category

### Customization
1. Update bank names in `models/Bank.ts`
2. Change colors in `tailwind.config.js`
3. Add new pages in `src/pages/`
4. Add new API endpoints in `src/services/api.ts`

### Deployment
When ready to deploy:
1. Build frontend: `npm run build`
2. Deploy to Vercel, Netlify, or your server
3. Update `.env` with production API URL
4. Deploy backend to cloud platform

---

## 📞 API Documentation

The backend includes comprehensive API documentation:

- **27 Total Endpoints** across 5 categories
- **Authentication**: JWT token-based
- **Response Format**: JSON with `success`, `message`, `data`
- **Error Handling**: Detailed error messages
- **Validation**: Schema-based validation with Mongoose

See `backend/API_DOCUMENTATION.md` for full details.

---

## 💡 Pro Tips

### Use React DevTools
```
Install React DevTools browser extension
→ Inspect component state and props
→ Debug performance issues
```

### Check Network Calls
```
Open DevTools (F12) → Network tab
→ See all API requests
→ Check response payloads
→ Verify token in headers
```

### Test API Manually
```
Use the included API_TEST.ps1 script to test all endpoints
Verifies backend is working correctly
```

### Development Speed
```bash
# Keep both terminals open:
# Terminal 1: npm run dev (backend)
# Terminal 2: npm run dev (frontend)

# Frontend hot-reloads on file changes
# Backend auto-restarts on file changes
```

---

## 📚 Documentation Files

- **README.md** - Project overview and features
- **DEVELOPMENT.md** - Detailed development guide
- **API_DOCUMENTATION.md** (backend) - Complete API reference
- **API_TEST.ps1** (backend) - Automated API test script

---

## 🎓 Learning Path

1. **Basics**: Follow the Quick Start above
2. **Explore**: Click around the application
3. **Understand**: Read component code in `src/pages/`
4. **Extend**: Add a new page or feature
5. **Deploy**: Build and deploy your changes

---

## ✨ Features Included

✅ User authentication (Register/Login)
✅ Bank account aggregation
✅ Transaction tracking
✅ Category management
✅ Multi-account support
✅ Responsive design
✅ Error handling
✅ Loading states
✅ Form validation
✅ State persistence

---

## 🆘 Get Help

1. **Check logs**: Browser console (F12) and terminal
2. **Read docs**: See documentation files above
3. **Inspect state**: Use React DevTools
4. **Test API**: Use API_TEST.ps1 script
5. **Reset**: Clear localStorage and re-login

---

**Ready to start? Run `npm run dev` in both directories! 🚀**

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `F12` | Open DevTools |
| `Ctrl+Shift+Delete` | Clear cache |
| `Ctrl+K` | Search in DevTools |
| `Ctrl+Shift+J` | Open Console |

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
