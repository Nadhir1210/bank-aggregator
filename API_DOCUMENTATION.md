# Bank Management API - Complete Documentation

## Overview
A comprehensive RESTful API for managing bank accounts, transactions, and financial data. Built with Express.js and MongoDB.

**Base URL:** `http://localhost:5000/api`

---

## Table of Contents
1. [Authentication Endpoints](#authentication-endpoints)
2. [Bank Connection Endpoints](#bank-connection-endpoints)
3. [Account Endpoints](#account-endpoints)
4. [Category Endpoints](#category-endpoints)
5. [Transaction Endpoints](#transaction-endpoints)
6. [Response Format](#response-format)
7. [Error Handling](#error-handling)
8. [Testing](#testing)

---

## Authentication Endpoints

### 1. Register User
**Endpoint:** `POST /auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "confirmPassword": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123abc...",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 2. Login User
**Endpoint:** `POST /auth/login`

Authenticate and receive JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123abc...",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

---

### 3. Get Current User
**Endpoint:** `GET /auth/me`

Retrieve authenticated user profile.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "id": "123abc...",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 4. Update Profile
**Endpoint:** `PATCH /auth/profile`

Update user profile information.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "firstName": "Jonathan",
  "lastName": "Smith"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "123abc...",
    "email": "user@example.com",
    "firstName": "Jonathan",
    "lastName": "Smith"
  }
}
```

---

## Bank Connection Endpoints

### 5. Connect Bank
**Endpoint:** `POST /banks/connect`

Connect a new bank account (simulated).

**Headers Required:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "bankName": "National Bank",
  "institutionId": "national_bank_123",
  "accessToken": "plaid_token_xyz"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Bank connected successfully",
  "bankConnection": {
    "id": "bank_456...",
    "userId": "123abc...",
    "bankName": "National Bank",
    "institutionId": "national_bank_123",
    "status": "active",
    "connectedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 6. List Banks
**Endpoint:** `GET /banks`

Retrieve all connected banks for the user.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "banks": [
    {
      "id": "bank_456...",
      "bankName": "National Bank",
      "institutionId": "national_bank_123",
      "status": "active",
      "connectedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 7. Get Bank Details
**Endpoint:** `GET /banks/{bankId}`

Retrieve details for a specific bank connection.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "bank": {
    "id": "bank_456...",
    "bankName": "National Bank",
    "institutionId": "national_bank_123",
    "status": "active",
    "connectedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 8. Sync Bank
**Endpoint:** `POST /banks/{bankId}/sync`

Synchronize bank data (fetch latest transactions).

**Headers Required:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Bank synced successfully",
  "syncedAccounts": 3,
  "syncedTransactions": 25
}
```

---

## Account Endpoints

### 9. Create Account
**Endpoint:** `POST /accounts`

Add a new account from a bank connection.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "bankConnectionId": "bank_456...",
  "accountName": "Checking Account",
  "accountNumber": "****1234",
  "accountType": "checking"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Account created successfully",
  "account": {
    "id": "acc_789...",
    "bankConnectionId": "bank_456...",
    "accountName": "Checking Account",
    "accountNumber": "****1234",
    "accountType": "checking",
    "balance": 5000.00,
    "currency": "USD",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 10. List Accounts
**Endpoint:** `GET /accounts`

Retrieve all accounts for the authenticated user.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `bankConnectionId` (optional): Filter by bank connection
- `accountType` (optional): Filter by type (checking, savings, etc.)

**Response (200 OK):**
```json
{
  "success": true,
  "accounts": [
    {
      "id": "acc_789...",
      "bankConnectionId": "bank_456...",
      "accountName": "Checking Account",
      "accountNumber": "****1234",
      "accountType": "checking",
      "balance": 5000.00,
      "currency": "USD"
    }
  ]
}
```

---

### 11. Get Account
**Endpoint:** `GET /accounts/{accountId}`

Retrieve details for a specific account.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "account": {
    "id": "acc_789...",
    "bankConnectionId": "bank_456...",
    "accountName": "Checking Account",
    "accountNumber": "****1234",
    "accountType": "checking",
    "balance": 5000.00,
    "currency": "USD",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 12. Update Account
**Endpoint:** `PUT /accounts/{accountId}`

Update account details.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "accountName": "Primary Checking"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Account updated successfully",
  "account": {
    "id": "acc_789...",
    "accountName": "Primary Checking",
    "accountNumber": "****1234",
    "accountType": "checking",
    "balance": 5000.00
  }
}
```

---

## Category Endpoints

### 13. List Categories
**Endpoint:** `GET /categories`

Retrieve all expense categories.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "categories": [
    {
      "id": "cat_101...",
      "userId": "123abc...",
      "name": "Groceries",
      "icon": "🛒",
      "color": "#FF6B6B",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 14. Create Category
**Endpoint:** `POST /categories`

Create a custom expense category.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "name": "Groceries",
  "icon": "🛒",
  "color": "#FF6B6B"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Category created successfully",
  "category": {
    "id": "cat_101...",
    "userId": "123abc...",
    "name": "Groceries",
    "icon": "🛒",
    "color": "#FF6B6B",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 15. Get Category
**Endpoint:** `GET /categories/{categoryId}`

Retrieve a specific category.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "category": {
    "id": "cat_101...",
    "name": "Groceries",
    "icon": "🛒",
    "color": "#FF6B6B"
  }
}
```

---

### 16. Update Category
**Endpoint:** `PUT /categories/{categoryId}`

Update category details.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "name": "Grocery Shopping",
  "icon": "🛒",
  "color": "#4CAF50"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Category updated successfully",
  "category": {
    "id": "cat_101...",
    "name": "Grocery Shopping",
    "icon": "🛒",
    "color": "#4CAF50"
  }
}
```

---

## Transaction Endpoints

### 17. Create Transaction
**Endpoint:** `POST /transactions`

Create a new transaction.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "accountId": "acc_789...",
  "type": "debit",
  "amount": 75.50,
  "description": "Supermarket purchase",
  "categoryId": "cat_101...",
  "transactionDate": "2024-01-15T14:30:00Z"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Transaction created successfully",
  "transaction": {
    "id": "txn_202...",
    "accountId": "acc_789...",
    "type": "debit",
    "amount": 75.50,
    "description": "Supermarket purchase",
    "categoryId": "cat_101...",
    "status": "completed",
    "transactionDate": "2024-01-15T14:30:00Z",
    "createdAt": "2024-01-15T15:00:00Z"
  }
}
```

---

### 18. List Transactions
**Endpoint:** `GET /transactions`

Retrieve all transactions for the user.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `type` (optional): Filter by type (debit, credit)
- `accountId` (optional): Filter by account
- `categoryId` (optional): Filter by category
- `startDate` (optional): Filter from date (ISO format)
- `endDate` (optional): Filter to date (ISO format)
- `limit` (optional): Number of results (default: 50)
- `offset` (optional): Skip N results (default: 0)

**Response (200 OK):**
```json
{
  "success": true,
  "transactions": [
    {
      "id": "txn_202...",
      "accountId": "acc_789...",
      "type": "debit",
      "amount": 75.50,
      "description": "Supermarket purchase",
      "categoryId": "cat_101...",
      "status": "completed",
      "transactionDate": "2024-01-15T14:30:00Z"
    }
  ],
  "pagination": {
    "total": 150,
    "limit": 50,
    "offset": 0
  }
}
```

---

### 19. Filter Transactions
**Endpoint:** `GET /transactions?type={type}&startDate={date}&endDate={date}`

Retrieve filtered transactions.

**Example:** `GET /transactions?type=debit&startDate=2024-01-01&endDate=2024-01-31`

**Response:** Same as List Transactions endpoint

---

### 20. Get Transaction
**Endpoint:** `GET /transactions/{transactionId}`

Retrieve details for a specific transaction.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "transaction": {
    "id": "txn_202...",
    "accountId": "acc_789...",
    "type": "debit",
    "amount": 75.50,
    "description": "Supermarket purchase",
    "categoryId": "cat_101...",
    "status": "completed",
    "transactionDate": "2024-01-15T14:30:00Z",
    "createdAt": "2024-01-15T15:00:00Z"
  }
}
```

---

### 21. Update Transaction
**Endpoint:** `PATCH /transactions/{transactionId}`

Update transaction details.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "description": "Weekly grocery shopping",
  "categoryId": "cat_101...",
  "amount": 80.00
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Transaction updated successfully",
  "transaction": {
    "id": "txn_202...",
    "accountId": "acc_789...",
    "type": "debit",
    "amount": 80.00,
    "description": "Weekly grocery shopping",
    "categoryId": "cat_101...",
    "status": "completed"
  }
}
```

---

### 22. Get Transaction Stats
**Endpoint:** `GET /transactions/stats`

Retrieve transaction statistics and analytics.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `startDate` (optional): Analytics start date
- `endDate` (optional): Analytics end date
- `accountId` (optional): Filter by account

**Response (200 OK):**
```json
{
  "success": true,
  "stats": {
    "totalTransactions": 150,
    "totalDebits": {
      "count": 100,
      "amount": 5000.00,
      "average": 50.00
    },
    "totalCredits": {
      "count": 50,
      "amount": 15000.00,
      "average": 300.00
    },
    "byCategory": [
      {
        "categoryId": "cat_101...",
        "categoryName": "Groceries",
        "totalAmount": 1200.00,
        "count": 24
      }
    ],
    "dailyAverage": 150.00,
    "netFlow": 10000.00
  }
}
```

---

## Response Format

All API responses follow a consistent format:

### Success Response (2xx)
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { /* response data */ }
}
```

### Error Response (4xx, 5xx)
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "type": "field|validation|auth|server",
      "value": null,
      "msg": "Detailed error message",
      "path": "fieldName",
      "location": "body|params|query"
    }
  ]
}
```

---

## Error Handling

### Common Error Codes

| Code | Error | Cause |
|------|-------|-------|
| 400 | Bad Request | Invalid input or malformed request |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | User lacks permissions for this resource |
| 404 | Not Found | Resource does not exist |
| 409 | Conflict | Resource already exists (e.g., duplicate email) |
| 422 | Validation Failed | Request validation errors |
| 500 | Server Error | Internal server error |

### Authentication Errors

```json
{
  "success": false,
  "message": "Unauthorized",
  "errors": [
    {
      "type": "auth",
      "msg": "No token provided",
      "path": "Authorization",
      "location": "headers"
    }
  ]
}
```

### Validation Errors

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "type": "field",
      "value": "invalid-email",
      "msg": "Invalid email format",
      "path": "email",
      "location": "body"
    }
  ]
}
```

---

## Testing

### Run Full Test Suite

Execute the PowerShell test script:
```powershell
.\API_TEST.ps1
```

### Run with Custom Parameters

```powershell
.\API_TEST.ps1 -BaseUrl "http://localhost:3000/api" -TestEmail "custom@test.com"
```

### Manual Testing with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Pass123!",
    "confirmPassword": "Pass123!",
    "firstName": "John",
    "lastName": "Doe"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Pass123!"
  }'

# Get User (with token)
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Implementation Notes

### Authentication
- Tokens are JWT format with 7-day expiration
- All authenticated endpoints require `Authorization: Bearer {token}` header
- Tokens should be securely stored (e.g., httpOnly cookies)

### Data Validation
- Email must be unique across the system
- Passwords must be at least 8 characters with mixed case and numbers
- Account numbers must be unique per bank connection
- Transaction amounts must be positive numbers

### Pagination
- Default limit: 50 items
- Maximum limit: 500 items
- Use `offset` and `limit` for pagination

### Rate Limiting
- Not enforced in development
- Production: 100 requests per minute per user

### CORS
- Configured for development: `*`
- Production: Restrict to frontend domain

---

## Endpoint Summary Table

| # | Method | Endpoint | Description |
|----|--------|----------|-------------|
| 1 | POST | `/auth/register` | Register new user |
| 2 | POST | `/auth/login` | Login user |
| 3 | GET | `/auth/me` | Get current user |
| 4 | PATCH | `/auth/profile` | Update profile |
| 5 | POST | `/banks/connect` | Connect bank |
| 6 | GET | `/banks` | List banks |
| 7 | GET | `/banks/{id}` | Get bank |
| 8 | POST | `/banks/{id}/sync` | Sync bank |
| 9 | POST | `/accounts` | Create account |
| 10 | GET | `/accounts` | List accounts |
| 11 | GET | `/accounts/{id}` | Get account |
| 12 | PUT | `/accounts/{id}` | Update account |
| 13 | GET | `/categories` | List categories |
| 14 | POST | `/categories` | Create category |
| 15 | GET | `/categories/{id}` | Get category |
| 16 | PUT | `/categories/{id}` | Update category |
| 17 | POST | `/transactions` | Create transaction |
| 18 | GET | `/transactions` | List transactions |
| 19 | GET | `/transactions?filters` | Filter transactions |
| 20 | GET | `/transactions/{id}` | Get transaction |
| 21 | PATCH | `/transactions/{id}` | Update transaction |
| 22 | GET | `/transactions/stats` | Transaction stats |

---

## Additional Resources

### Setup & Installation
- Backend server must be running on `http://localhost:5000`
- MongoDB database must be configured and accessible
- Environment variables: `.env` file in backend directory

### Development
- Node.js version 14+ required
- npm or yarn package manager
- RESTful API architecture with Express.js

### Database
- MongoDB for persistent storage
- Collections: users, bankConnections, accounts, categories, transactions

---

**Last Updated:** 2024
**API Version:** 1.0
**Status:** Production Ready
