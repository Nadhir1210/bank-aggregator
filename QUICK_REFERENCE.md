# Bank API - Quick Reference Guide

## 🚀 Getting Started

### Prerequisites
- Backend server running on `http://localhost:5000`
- Node.js and npm installed
- MongoDB running

### Starting the Server
```bash
cd backend
npm install
npm start
```

---

## 📋 API Endpoints Overview

### **Authentication (4 endpoints)**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/auth/register` | Create new account |
| POST | `/auth/login` | Get authentication token |
| GET | `/auth/me` | Get current user |
| PATCH | `/auth/profile` | Update user profile |

### **Banks (4 endpoints)**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/banks/connect` | Connect bank account |
| GET | `/banks` | List all banks |
| GET | `/banks/{id}` | Get bank details |
| POST | `/banks/{id}/sync` | Sync bank data |

### **Accounts (4 endpoints)**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/accounts` | Create account |
| GET | `/accounts` | List accounts |
| GET | `/accounts/{id}` | Get account details |
| PUT | `/accounts/{id}` | Update account |

### **Categories (4 endpoints)**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/categories` | List categories |
| POST | `/categories` | Create category |
| GET | `/categories/{id}` | Get category |
| PUT | `/categories/{id}` | Update category |

### **Transactions (6 endpoints)**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/transactions` | Create transaction |
| GET | `/transactions` | List all transactions |
| GET | `/transactions?type=debit` | Filter transactions |
| GET | `/transactions/{id}` | Get transaction details |
| PATCH | `/transactions/{id}` | Update transaction |
| GET | `/transactions/stats` | Get transaction statistics |

**Total: 22 Endpoints**

---

## 🔑 Authentication

Every protected endpoint requires:
```
Authorization: Bearer {token}
Content-Type: application/json
```

### Get Token (2-Step Process)

**Step 1: Register**
```json
POST /auth/register
{
  "email": "user@example.com",
  "password": "Pass123!",
  "confirmPassword": "Pass123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Step 2: Use Token**
```
Authorization: Bearer {token_from_response}
```

---

## 📊 Typical Workflow

### 1️⃣ Setup User & Bank
```bash
Register → Login → Connect Bank → View Banks
```

### 2️⃣ Create Accounts & Categories
```bash
Create Account → Create Category → List Both
```

### 3️⃣ Manage Transactions
```bash
Create Transaction → List → Filter → Update Stats
```

---

## 🧪 Testing

### Run All Tests
```powershell
.\API_TEST.ps1
```

### Test Specific Features
```powershell
# Register only
$headers = @{"Content-Type" = "application/json"}
$body = @{
  email = "test@example.com"
  password = "Pass123!"
  confirmPassword = "Pass123!"
  firstName = "Test"
  lastName = "User"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/register" `
  -Method POST -Headers $headers -Body $body
```

---

## 📝 Common Payloads

### Register New User
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "confirmPassword": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

### Connect Bank
```json
{
  "bankName": "National Bank",
  "institutionId": "bank_id_123",
  "accessToken": "plaid_token_xyz"
}
```

### Create Account
```json
{
  "bankConnectionId": "bank_123",
  "accountName": "Checking Account",
  "accountNumber": "****1234",
  "accountType": "checking"
}
```

### Create Category
```json
{
  "name": "Groceries",
  "icon": "🛒",
  "color": "#FF6B6B"
}
```

### Create Transaction
```json
{
  "accountId": "acc_123",
  "type": "debit",
  "amount": 50.00,
  "description": "Grocery shopping",
  "categoryId": "cat_123"
}
```

---

## 🔍 Query Parameters

### List Transactions Filters
```
?type=debit              # Filter by type (debit/credit)
?accountId=acc_123       # Filter by account
?categoryId=cat_123      # Filter by category
?startDate=2024-01-01    # From date
?endDate=2024-01-31      # To date
?limit=50                # Results per page (max 500)
?offset=0                # Skip N results
```

### Example
```
GET /transactions?type=debit&startDate=2024-01-01&limit=25
```

---

## ⚠️ Error Codes

| Code | Meaning | Solution |
|------|---------|----------|
| 400 | Bad Request | Check request format |
| 401 | Unauthorized | Add valid token header |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Check resource ID |
| 409 | Conflict | Resource already exists |
| 422 | Validation Failed | Review validation errors |
| 500 | Server Error | Check backend logs |

---

## 💾 Response Format

### Success (2xx)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* your data */ }
}
```

### Error (4xx, 5xx)
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "type": "field",
      "msg": "Validation message",
      "path": "fieldName",
      "location": "body"
    }
  ]
}
```

---

## 📚 Documentation Files

- **`API_DOCUMENTATION.md`** - Complete API reference
- **`API_TEST.ps1`** - Automated test suite
- **`QUICK_REFERENCE.md`** - This file

---

## 🛠️ Troubleshooting

### Backend Won't Start
```bash
# Check Node.js version
node --version  # Should be 14+

# Reinstall dependencies
rm -r node_modules package-lock.json
npm install

# Check MongoDB connection
# Ensure MongoDB is running and MONGODB_URI (or MONGO_URI / DATABASE_URL) is set in .env
```

### Tests Failing
```powershell
# Ensure backend is running
# Clear previous test data in MongoDB
# Run with fresh test email
.\API_TEST.ps1 -TestEmail "fresh_test@example.com"
```

### Token Expired
```
Error: Unauthorized
Solution: Login again to get new token
```

---

## 🔐 Security Notes

- **Never** commit `.env` file with secrets
- **Never** expose tokens in logs or URLs
- Use HTTPS in production
- Passwords minimum: 8 chars, uppercase, number, special char
- Tokens expire in 7 days

---

## 📞 Support

For detailed information, see `API_DOCUMENTATION.md`

For testing, run `.\API_TEST.ps1`

---

**Quick Stats:**
- ✅ 22 Total Endpoints
- ✅ 4 Resource Types (Banks, Accounts, Categories, Transactions)
- ✅ Full CRUD Operations
- ✅ Transaction Filtering & Analytics
- ✅ User Authentication & Authorization

---

**Version:** 1.0  
**Last Updated:** 2024  
**Status:** Production Ready ✅
