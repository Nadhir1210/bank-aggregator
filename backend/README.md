# 🏦 Bank Account Aggregator - Backend API

Complete REST API for aggregating multiple bank accounts using the MERN stack.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud via MongoDB Atlas)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Configure environment variables:**
Create a `.env` file in the backend folder with:
```env
MONGODB_URI=mongodb://localhost:27017/bank-aggregator
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

3. **Start the server:**
```bash
# Development with nodemon
npm run dev

# Production
npm start
```

Server runs on `http://localhost:5000`

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected routes require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Routes

### Register User
**POST** `/auth/register`
```json
{
  "firstName": "Ahmed",
  "lastName": "Tounsi",
  "email": "ahmed@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### Login
**POST** `/auth/login`
```json
{
  "email": "ahmed@example.com",
  "password": "password123"
}
```

### Get Current User
**GET** `/auth/me` (Protected)

### Update Profile
**PATCH** `/auth/profile` (Protected)
```json
{
  "firstName": "Ahmed",
  "lastName": "Tounsi",
  "phone": "+216 XX XXX XXX",
  "avatar": "url_to_avatar"
}
```

---

## 🏦 Bank Connection Routes

### Connect Bank
**POST** `/banks/connect` (Protected)
```json
{
  "bankName": "BNA",
  "institutionId": "bna_123",
  "accessToken": "sandbox_token_xyz",
  "refreshToken": "refresh_token_xyz"
}
```

### Get All Connected Banks
**GET** `/banks/` (Protected)

### Get Single Bank
**GET** `/banks/:id` (Protected)

### Disconnect Bank
**DELETE** `/banks/:id` (Protected)

### Sync Bank Data
**POST** `/banks/:id/sync` (Protected)

---

## 💳 Account Routes

### Create Account
**POST** `/accounts/` (Protected)
```json
{
  "bankConnectionId": "bank_id_here",
  "accountName": "My Checking Account",
  "accountNumber": "1234567890",
  "accountType": "checking",
  "currency": "TND",
  "IBAN": "TN5910006035183910100186",
  "BIC": "BNAFTNTN"
}
```

### Get All Accounts
**GET** `/accounts/` (Protected)

### Get Single Account
**GET** `/accounts/:id` (Protected)

### Update Account
**PUT** `/accounts/:id` (Protected)
```json
{
  "accountName": "Updated Account Name",
  "currency": "USD"
}
```

### Delete Account
**DELETE** `/accounts/:id` (Protected)

---

## 💸 Transaction Routes

### Create Transaction
**POST** `/transactions/` (Protected)
```json
{
  "accountId": "account_id_here",
  "type": "debit",
  "amount": 150.50,
  "currency": "TND",
  "description": "Grocery shopping",
  "merchant": "Carrefour",
  "reference": "TXN-2024-001",
  "date": "2024-01-15T10:30:00Z"
}
```

### Get All Transactions
**GET** `/transactions/?accountId=...&type=debit&startDate=...&endDate=...&page=1&limit=20` (Protected)

### Get Transaction Statistics
**GET** `/transactions/stats?accountId=...&startDate=...&endDate=...` (Protected)

### Get Single Transaction
**GET** `/transactions/:id` (Protected)

### Update Transaction
**PATCH** `/transactions/:id` (Protected)
```json
{
  "categories": ["category_id_1", "category_id_2"],
  "notes": "Added note",
  "description": "Updated description"
}
```

### Delete Transaction
**DELETE** `/transactions/:id` (Protected)

---

## 🏷️ Category Routes

### Create Category
**POST** `/categories/` (Protected)
```json
{
  "name": "Groceries",
  "description": "Food and grocery expenses",
  "color": "#e74c3c",
  "icon": "shopping-cart"
}
```

### Get All Categories
**GET** `/categories/` (Protected)

### Get Single Category
**GET** `/categories/:id` (Protected)

### Update Category
**PUT** `/categories/:id` (Protected)
```json
{
  "name": "Updated Name",
  "color": "#3498db",
  "icon": "updated-icon"
}
```

### Delete Category
**DELETE** `/categories/:id` (Protected)

---

## 📊 Database Schema

### User Model
- `_id` (ObjectId)
- `firstName` (String)
- `lastName` (String)
- `email` (String, Unique)
- `password` (String, Hashed)
- `phone` (String, Optional)
- `avatar` (String, Optional)
- `isActive` (Boolean)
- `createdAt` (Date)
- `updatedAt` (Date)

### BankConnection Model
- `_id` (ObjectId)
- `userId` (ObjectId, Ref: User) - **1-to-Many**
- `bankName` (String)
- `accessToken` (String)
- `refreshToken` (String)
- `institutionId` (String)
- `isConnected` (Boolean)
- `lastSyncedAt` (Date)
- `expiresAt` (Date)
- `createdAt` (Date)

### Account Model
- `_id` (ObjectId)
- `userId` (ObjectId, Ref: User)
- `bankConnectionId` (ObjectId, Ref: BankConnection) - **1-to-Many**
- `accountName` (String)
- `accountNumber` (String, Unique)
- `accountType` (String)
- `currency` (String)
- `balance` (Number)
- `availableBalance` (Number)
- `IBAN` (String)
- `BIC` (String)
- `isActive` (Boolean)

### Transaction Model
- `_id` (ObjectId)
- `userId` (ObjectId, Ref: User)
- `accountId` (ObjectId, Ref: Account) - **1-to-Many**
- `categories` (Array of ObjectId, Ref: Category) - **N-to-Many**
- `type` (String: debit, credit)
- `amount` (Number)
- `currency` (String)
- `description` (String)
- `merchant` (String)
- `reference` (String, Unique)
- `date` (Date)
- `balance` (Number)
- `status` (String)
- `notes` (String)

### Category Model
- `_id` (ObjectId)
- `userId` (ObjectId, Ref: User)
- `name` (String)
- `description` (String)
- `color` (String, Hex)
- `icon` (String)
- `isDefault` (Boolean)
- `createdAt` (Date)

---

## 🔒 Security Features

✅ **JWT Authentication** - Secure token-based authentication  
✅ **Password Hashing** - bcryptjs with salt rounds  
✅ **CORS Protection** - Configurable cross-origin requests  
✅ **Input Validation** - express-validator for all inputs  
✅ **Error Handling** - Global error middleware  
✅ **Environment Variables** - dotenv for secrets management  

---

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                 (MongoDB connection)
├── controllers/
│   ├── authController.js
│   ├── bankController.js
│   ├── accountController.js
│   ├── transactionController.js
│   └── categoryController.js
├── middleware/
│   ├── authGuard.js          (JWT validation)
│   ├── errorHandler.js       (Global error handler)
│   └── validation.js         (Input validation)
├── models/
│   ├── User.js
│   ├── BankConnection.js
│   ├── Account.js
│   ├── Transaction.js
│   └── Category.js
├── routes/
│   ├── authRoutes.js
│   ├── bankRoutes.js
│   ├── accountRoutes.js
│   ├── transactionRoutes.js
│   └── categoryRoutes.js
├── .env                      (Environment variables)
├── server.js                 (Main entry point)
└── package.json
```

---

## 🧪 Testing with Postman

1. Import the API routes into Postman
2. Register a new user
3. Copy the JWT token from the response
4. Add token to Authorization header for protected routes
5. Test all CRUD operations

---

## 🚀 Deployment

### Deploy to Heroku
```bash
heroku create bank-aggregator-api
git push heroku main
heroku config:set MONGODB_URI=your_atlas_uri
heroku logs --tail
```

### Deploy to Railway/Render
1. Connect your GitHub repo
2. Set environment variables
3. Deploy!

---

## 📝 Notes

- Sandbox bank API integration is simulated
- Password must be at least 6 characters
- All timestamps are in UTC
- Default categories are created on user registration

---

## 🎯 Next Steps

- ✅ Backend API complete
- ⏳ Frontend React app (Vite)
- ⏳ Dashboard with charts
- ⏳ AI analysis with Gemini
- ⏳ Real bank integration (Plaid/TrueLayer)

---

**Made with ❤️ for MERN Exam**
