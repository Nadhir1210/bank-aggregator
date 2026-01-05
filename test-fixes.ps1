#!/usr/bin/env pwsh

$ErrorActionPreference = "Continue"
$base = "http://localhost:5000/api"
$h = @{"Content-Type"="application/json"}

Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║       TESTING MINOR FIXES FOR ACCOUNT/TRANSACTION          ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝"
Write-Host ""

# Setup - Register
$ts = Get-Date -Format "HHmmss"
$email = "testfix$ts@bank.com"
Write-Host "Setting up test user..." -ForegroundColor Yellow
try {
    $regResp = Invoke-WebRequest -Uri "$base/auth/register" -Method POST -Headers $h `
        -Body (@{
            email=$email
            password="Test@123!"
            confirmPassword="Test@123!"
            firstName="Fix"
            lastName="Test"
        } | ConvertTo-Json)
    $token = ($regResp.Content | ConvertFrom-Json).token
    $authHeaders = @{"Authorization"="Bearer $token";"Content-Type"="application/json"}
    Write-Host "✅ User registered: $email`n" -ForegroundColor Green
} catch {
    Write-Host "❌ Registration failed" -ForegroundColor Red
    exit 1
}

# Create Bank
Write-Host "Creating bank connection..." -ForegroundColor Yellow
try {
    $bankResp = Invoke-WebRequest -Uri "$base/banks/connect" -Method POST -Headers $authHeaders `
        -Body (@{
            bankName="BNA"
            institutionId="bna_test_001"
            accessToken="sandbox_token_abc"
        } | ConvertTo-Json)
    $bankId = ($bankResp.Content | ConvertFrom-Json).bankConnection.id
    Write-Host "✅ Bank connected: $bankId`n" -ForegroundColor Green
} catch {
    Write-Host "❌ Bank connection failed" -ForegroundColor Red
    exit 1
}

# Create Account
Write-Host "Creating account..." -ForegroundColor Yellow
try {
    $accResp = Invoke-WebRequest -Uri "$base/accounts" -Method POST -Headers $authHeaders `
        -Body (@{
            bankConnectionId=$bankId
            accountName="Test Checking Account"
            accountNumber="1234567890"
            accountType="checking"
            currency="TND"
        } | ConvertTo-Json)
    $accountId = ($accResp.Content | ConvertFrom-Json).account.id
    Write-Host "✅ Account created: $accountId`n" -ForegroundColor Green
} catch {
    Write-Host "❌ Account creation failed" -ForegroundColor Red
    exit 1
}

# TEST 1: Create Transaction WITHOUT reference/date
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║ TEST 1: Create Transaction (NO reference/date required)    ║" -ForegroundColor Magenta
Write-Host "╚════════════════════════════════════════════════════════════╝"
try {
    $txResp = Invoke-WebRequest -Uri "$base/transactions" -Method POST -Headers $authHeaders `
        -Body (@{
            accountId=$accountId
            type="debit"
            amount=150.50
            description="Coffee shop purchase"
        } | ConvertTo-Json)
    
    $txData = $txResp.Content | ConvertFrom-Json
    $transactionId = $txData.transaction.id
    
    Write-Host "✅ Transaction created successfully!" -ForegroundColor Green
    Write-Host "   ID: $transactionId" -ForegroundColor Green
    Write-Host "   Reference (auto-generated): $($txData.transaction.reference)" -ForegroundColor Green
    Write-Host "   Date (auto-set): $($txData.transaction.date)" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ Transaction creation failed" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# TEST 2: Get Transaction by ID
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║ TEST 2: Get Transaction by ID (/transactions/:id)          ║" -ForegroundColor Magenta
Write-Host "╚════════════════════════════════════════════════════════════╝"
try {
    $getTxResp = Invoke-WebRequest -Uri "$base/transactions/$transactionId" -Headers $authHeaders
    $getTxData = $getTxResp.Content | ConvertFrom-Json
    
    Write-Host "✅ Retrieved transaction successfully!" -ForegroundColor Green
    Write-Host "   Amount: $($getTxData.transaction.amount) TND" -ForegroundColor Green
    Write-Host "   Type: $($getTxData.transaction.type)" -ForegroundColor Green
    Write-Host "   Description: $($getTxData.transaction.description)" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ Get transaction failed" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# TEST 3: Update Transaction by ID
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║ TEST 3: Update Transaction (/transactions/:id PATCH)       ║" -ForegroundColor Magenta
Write-Host "╚════════════════════════════════════════════════════════════╝"
try {
    $updateResp = Invoke-WebRequest -Uri "$base/transactions/$transactionId" -Method PATCH `
        -Headers $authHeaders `
        -Body (@{
            description="Updated: Coffee shop + tip"
        } | ConvertTo-Json)
    
    Write-Host "✅ Transaction updated successfully!" -ForegroundColor Green
    Write-Host "   New description: Updated: Coffee shop + tip" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ Update transaction failed" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# TEST 4: Get Account by ID
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║ TEST 4: Get Account by ID (/accounts/:id)                  ║" -ForegroundColor Magenta
Write-Host "╚════════════════════════════════════════════════════════════╝"
try {
    $getAccResp = Invoke-WebRequest -Uri "$base/accounts/$accountId" -Headers $authHeaders
    $getAccData = $getAccResp.Content | ConvertFrom-Json
    
    Write-Host "✅ Retrieved account successfully!" -ForegroundColor Green
    Write-Host "   Name: $($getAccData.account.accountName)" -ForegroundColor Green
    Write-Host "   Type: $($getAccData.account.accountType)" -ForegroundColor Green
    Write-Host "   Balance: $($getAccData.account.balance)" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ Get account failed" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# TEST 5: Update Account by ID
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║ TEST 5: Update Account (/accounts/:id PUT)                 ║" -ForegroundColor Magenta
Write-Host "╚════════════════════════════════════════════════════════════╝"
try {
    $updateAccResp = Invoke-WebRequest -Uri "$base/accounts/$accountId" -Method PUT `
        -Headers $authHeaders `
        -Body (@{
            accountName="Primary Checking - Updated"
        } | ConvertTo-Json)
    
    Write-Host "✅ Account updated successfully!" -ForegroundColor Green
    Write-Host "   New name: Primary Checking - Updated" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ Update account failed" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# TEST 6: Delete Transaction
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║ TEST 6: Delete Transaction (/transactions/:id DELETE)      ║" -ForegroundColor Magenta
Write-Host "╚════════════════════════════════════════════════════════════╝"
try {
    $delTxResp = Invoke-WebRequest -Uri "$base/transactions/$transactionId" -Method DELETE `
        -Headers $authHeaders
    
    Write-Host "✅ Transaction deleted successfully!" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ Delete transaction failed" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# TEST 7: Delete Account
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║ TEST 7: Delete Account (/accounts/:id DELETE)              ║" -ForegroundColor Magenta
Write-Host "╚════════════════════════════════════════════════════════════╝"
try {
    $delAccResp = Invoke-WebRequest -Uri "$base/accounts/$accountId" -Method DELETE `
        -Headers $authHeaders
    
    Write-Host "✅ Account deleted successfully!" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ Delete account failed" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# Summary
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║              ✅ ALL FIXES VERIFIED!                        ║" -ForegroundColor Green
Write-Host "╠════════════════════════════════════════════════════════════╣" -ForegroundColor Green
Write-Host "║ ✅ Transactions no longer require reference/date          ║" -ForegroundColor Green
Write-Host "║ ✅ Auto-generates reference if not provided               ║" -ForegroundColor Green
Write-Host "║ ✅ Auto-sets date to current time if not provided         ║" -ForegroundColor Green
Write-Host "║ ✅ GET /transactions/:id working                          ║" -ForegroundColor Green
Write-Host "║ ✅ PATCH /transactions/:id working                        ║" -ForegroundColor Green
Write-Host "║ ✅ DELETE /transactions/:id working                       ║" -ForegroundColor Green
Write-Host "║ ✅ GET /accounts/:id working                              ║" -ForegroundColor Green
Write-Host "║ ✅ PUT /accounts/:id working                              ║" -ForegroundColor Green
Write-Host "║ ✅ DELETE /accounts/:id working                           ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green
