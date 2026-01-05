# Bank Aggregator - Complete API Reference & Testing Guide

## 🔐 Authentication

### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "Password123!"
}

Response: 201 Created
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": "...", "firstName": "John", "lastName": "Doe", "email": "john@example.com" }
}
```

### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123!"
}

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": "...", "firstName": "John", "lastName": "Doe", "email": "john@example.com" }
}
```

### Get User Profile
```
GET /api/auth/me
Authorization: Bearer {token}

Response: 200 OK
{
  "user": {
    "id": "...",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "123-456-7890",
    "avatar": "https://..."
  }
}
```

### Update User Profile
```
PATCH /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "123-456-7890",
  "avatar": "https://..."
}

Response: 200 OK
{
  "user": { "id": "...", "firstName": "John", ... }
}
```

## 🏦 Banks

### Connect Bank
```
POST /api/banks
Authorization: Bearer {token}
Content-Type: application/json

{
  "bankName": "BNA",
  "institutionId": "inst_123",
  "accessToken": "access_token_value"
}

Response: 201 Created
{
  "bank": {
    "id": "...",
    "bankName": "BNA",
    "institutionId": "inst_123",
    "status": "active",
    "createdAt": "2024-01-15T10:00:00Z"
  }
}
```

### List Banks
```
GET /api/banks
Authorization: Bearer {token}

Response: 200 OK
{
  "bankConnections": [
    {
      "id": "bank_1",
      "bankName": "BNA",
      "status": "active",
      "createdAt": "2024-01-15T10:00:00Z"
    },
    {
      "id": "bank_2",
      "bankName": "ATB",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get Bank Details
```
GET /api/banks/{bankId}
Authorization: Bearer {token}

Response: 200 OK
{
  "bank": {
    "id": "bank_1",
    "bankName": "BNA",
    "institutionId": "inst_123",
    "status": "active",
    "createdAt": "2024-01-15T10:00:00Z"
  }
}
```

### Sync Bank
```
POST /api/banks/{bankId}/sync
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Bank synced successfully",
  "accounts": [
    {
      "_id": "acc_1",
      "accountName": "Checking Account",
      "accountNumber": "123456789",
      "balance": 5000,
      "currency": "USD"
    }
  ]
}
```

### Disconnect Bank
```
DELETE /api/banks/{bankId}
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Bank disconnected successfully"
}
```

## 💳 Accounts

### Create Account
```
POST /api/accounts
Authorization: Bearer {token}
Content-Type: application/json

{
  "accountName": "Savings Account",
  "accountType": "savings",
  "balance": 10000,
  "currency": "USD"
}

Response: 201 Created
{
  "account": {
    "_id": "acc_1",
    "accountName": "Savings Account",
    "accountType": "savings",
    "balance": 10000,
    "currency": "USD",
    "createdAt": "2024-01-15T10:00:00Z"
  }
}
```

### List Accounts
```
GET /api/accounts
Authorization: Bearer {token}

Response: 200 OK
{
  "accounts": [
    {
      "_id": "acc_1",
      "accountName": "Checking Account",
      "accountType": "checking",
      "balance": 5000,
      "currency": "USD"
    },
    {
      "_id": "acc_2",
      "accountName": "Savings Account",
      "accountType": "savings",
      "balance": 10000,
      "currency": "USD"
    }
  ]
}
```

### Get Account Details
```
GET /api/accounts/{accountId}
Authorization: Bearer {token}

Response: 200 OK
{
  "account": {
    "_id": "acc_1",
    "accountName": "Checking Account",
    "accountType": "checking",
    "accountNumber": "123456789",
    "balance": 5000,
    "currency": "USD",
    "createdAt": "2024-01-15T10:00:00Z"
  }
}
```

### Update Account
```
PATCH /api/accounts/{accountId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "accountName": "Updated Account Name",
  "currency": "EUR"
}

Response: 200 OK
{
  "account": {
    "_id": "acc_1",
    "accountName": "Updated Account Name",
    "currency": "EUR",
    ...
  }
}
```

### Delete Account
```
DELETE /api/accounts/{accountId}
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Account deleted successfully"
}
```

## 📂 Categories

### Create Category
```
POST /api/categories
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Groceries",
  "icon": "🛒",
  "color": "#FF5733"
}

Response: 201 Created
{
  "category": {
    "_id": "cat_1",
    "name": "Groceries",
    "icon": "🛒",
    "color": "#FF5733",
    "createdAt": "2024-01-15T10:00:00Z"
  }
}
```

### List Categories
```
GET /api/categories
Authorization: Bearer {token}

Response: 200 OK
{
  "categories": [
    {
      "_id": "cat_1",
      "name": "Groceries",
      "icon": "🛒",
      "color": "#FF5733"
    },
    {
      "_id": "cat_2",
      "name": "Transportation",
      "icon": "🚗",
      "color": "#3366FF"
    }
  ]
}
```

### Get Category Details
```
GET /api/categories/{categoryId}
Authorization: Bearer {token}

Response: 200 OK
{
  "category": {
    "_id": "cat_1",
    "name": "Groceries",
    "icon": "🛒",
    "color": "#FF5733",
    "createdAt": "2024-01-15T10:00:00Z"
  }
}
```

### Update Category
```
PATCH /api/categories/{categoryId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Food & Groceries",
  "color": "#FF6633"
}

Response: 200 OK
{
  "category": {
    "_id": "cat_1",
    "name": "Food & Groceries",
    "icon": "🛒",
    "color": "#FF6633",
    ...
  }
}
```

### Delete Category
```
DELETE /api/categories/{categoryId}
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Category deleted successfully"
}
```

## 💰 Transactions

### Create Transaction
```
POST /api/transactions
Authorization: Bearer {token}
Content-Type: application/json

{
  "accountId": "acc_1",
  "type": "debit",
  "amount": 50.25,
  "description": "Grocery shopping at Walmart",
  "categoryId": "cat_1"
}

Response: 201 Created
{
  "transaction": {
    "_id": "tx_1",
    "accountId": "acc_1",
    "type": "debit",
    "amount": 50.25,
    "description": "Grocery shopping at Walmart",
    "categoryId": "cat_1",
    "date": "2024-01-15T10:00:00Z",
    "status": "completed"
  }
}
```

### List Transactions
```
GET /api/transactions
Authorization: Bearer {token}
Query Params:
  - type: "debit" | "credit" (optional)
  - accountId: "acc_1" (optional)
  - limit: 50 (optional, default: 100)
  - offset: 0 (optional)

Response: 200 OK
{
  "transactions": [
    {
      "_id": "tx_1",
      "accountId": "acc_1",
      "type": "debit",
      "amount": 50.25,
      "description": "Grocery shopping",
      "date": "2024-01-15T10:00:00Z",
      "status": "completed"
    },
    {
      "_id": "tx_2",
      "accountId": "acc_1",
      "type": "credit",
      "amount": 2000,
      "description": "Salary deposit",
      "date": "2024-01-14T10:00:00Z",
      "status": "completed"
    }
  ]
}
```

### Get Transaction Details
```
GET /api/transactions/{transactionId}
Authorization: Bearer {token}

Response: 200 OK
{
  "transaction": {
    "_id": "tx_1",
    "accountId": "acc_1",
    "type": "debit",
    "amount": 50.25,
    "description": "Grocery shopping",
    "categoryId": "cat_1",
    "date": "2024-01-15T10:00:00Z",
    "status": "completed"
  }
}
```

### Update Transaction
```
PATCH /api/transactions/{transactionId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "description": "Walmart groceries",
  "categoryId": "cat_2"
}

Response: 200 OK
{
  "transaction": {
    "_id": "tx_1",
    "description": "Walmart groceries",
    "categoryId": "cat_2",
    ...
  }
}
```

### Delete Transaction
```
DELETE /api/transactions/{transactionId}
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Transaction deleted successfully"
}
```

### Get Transaction Statistics
```
GET /api/transactions/stats
Authorization: Bearer {token}
Query Params:
  - accountId: "acc_1" (optional)
  - startDate: "2024-01-01" (optional)
  - endDate: "2024-01-31" (optional)

Response: 200 OK
{
  "stats": {
    "totalDebit": 1500.50,
    "totalCredit": 5000.00,
    "netBalance": 3499.50,
    "transactionCount": 45,
    "categoryWiseSpending": {
      "Groceries": 250.00,
      "Transportation": 150.00,
      "Entertainment": 100.00
    }
  }
}
```

## 🧪 Testing with PowerShell

### Test All Endpoints
```powershell
# From backend directory, run the test script:
.\API_TEST.ps1

# Expected Output:
# ✅ REGISTER OK (1/27)
# ✅ LOGIN OK (2/27)
# ... (continues for all 27 endpoints)
# 27/27 ENDPOINTS PASSING ✅
```

### Manual Testing with cURL (or PowerShell)

#### Register and Login
```powershell
# Register
$registerResponse = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" `
  -Method Post `
  -Headers @{"Content-Type"="application/json"} `
  -Body (@{
    firstName = "Test"
    lastName = "User"
    email = "test@example.com"
    password = "TestPass123!"
  } | ConvertTo-Json)

$token = $registerResponse.token

# Use token for authenticated requests
$headers = @{
  "Authorization" = "Bearer $token"
  "Content-Type" = "application/json"
}
```

#### Create Bank
```powershell
$bankResponse = Invoke-RestMethod -Uri "http://localhost:5000/api/banks" `
  -Method Post `
  -Headers $headers `
  -Body (@{
    bankName = "BNA"
    institutionId = "inst_123"
    accessToken = "token_123"
  } | ConvertTo-Json)

$bankId = $bankResponse.bank.id
```

#### Create Account
```powershell
$accountResponse = Invoke-RestMethod -Uri "http://localhost:5000/api/accounts" `
  -Method Post `
  -Headers $headers `
  -Body (@{
    accountName = "Checking"
    accountType = "checking"
    balance = 5000
    currency = "USD"
  } | ConvertTo-Json)

$accountId = $accountResponse.account._id
```

#### Create Category
```powershell
$categoryResponse = Invoke-RestMethod -Uri "http://localhost:5000/api/categories" `
  -Method Post `
  -Headers $headers `
  -Body (@{
    name = "Groceries"
    icon = "🛒"
    color = "#FF5733"
  } | ConvertTo-Json)

$categoryId = $categoryResponse.category._id
```

#### Create Transaction
```powershell
$txResponse = Invoke-RestMethod -Uri "http://localhost:5000/api/transactions" `
  -Method Post `
  -Headers $headers `
  -Body (@{
    accountId = $accountId
    type = "debit"
    amount = 50.50
    description = "Grocery shopping"
    categoryId = $categoryId
  } | ConvertTo-Json)
```

#### Get Statistics
```powershell
$statsResponse = Invoke-RestMethod -Uri "http://localhost:5000/api/transactions/stats" `
  -Method Get `
  -Headers $headers

$statsResponse.stats
```

## 📊 Database Structure

### Users Collection
```json
{
  "_id": ObjectId,
  "firstName": "string",
  "lastName": "string",
  "email": "string (unique)",
  "password": "string (hashed)",
  "phone": "string",
  "avatar": "string (URL)",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### BankConnections Collection
```json
{
  "_id": ObjectId,
  "id": "string",
  "userId": ObjectId,
  "bankName": "enum: [BNA, ATB, BIAT, Amen Bank, UIB]",
  "institutionId": "string",
  "accessToken": "string",
  "status": "enum: [active, inactive]",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Accounts Collection
```json
{
  "_id": ObjectId,
  "userId": ObjectId,
  "bankConnectionId": ObjectId,
  "accountName": "string",
  "accountNumber": "string",
  "accountType": "enum: [checking, savings, credit, investment, cryptocurrency]",
  "balance": "number",
  "currency": "string (ISO 4217)",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Categories Collection
```json
{
  "_id": ObjectId,
  "userId": ObjectId,
  "name": "string",
  "icon": "string (emoji)",
  "color": "string (hex)",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Transactions Collection
```json
{
  "_id": ObjectId,
  "userId": ObjectId,
  "accountId": ObjectId,
  "categoryId": ObjectId,
  "type": "enum: [debit, credit]",
  "amount": "number",
  "description": "string",
  "date": "date",
  "status": "enum: [completed, pending, failed]",
  "createdAt": "date",
  "updatedAt": "date"
}
```

## ✅ Test Accounts

### Account 1
- Email: john@example.com
- Password: Password123!
- Accounts: 6
- Transactions: 186

### Account 2
- Email: jane@example.com
- Password: Password123!
- Accounts: 7
- Transactions: 285

### Account 3
- Email: ahmed@example.com
- Password: Password123!
- Accounts: 8
- Transactions: 361

## 🔍 Error Responses

### Unauthorized (401)
```json
{
  "message": "No token provided"
}
```

### Validation Error (400)
```json
{
  "message": "Validation failed",
  "errors": ["email is required", "password must be at least 8 characters"]
}
```

### Not Found (404)
```json
{
  "message": "Resource not found"
}
```

### Server Error (500)
```json
{
  "message": "Internal server error"
}
```

---

**Base URL**: `http://localhost:5000/api`
**Authentication**: JWT Bearer Token
**Content-Type**: `application/json`
