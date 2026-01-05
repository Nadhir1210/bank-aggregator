# Bank API Test - All 27 Endpoints

$Base = "http://localhost:5000/api"
$Email = "test_$(Get-Random)@t.com"
$Pass = "P@ss123!"
$P = 0
$F = 0

Write-Host "`n=== Bank API Test ===" -ForegroundColor Cyan
Write-Host "Testing: $Email`n"

function T {
    param([int]$N, [string]$Na, [string]$U, [string]$M="GET", $H, $Bo)
    $S = "FAIL"
    $Re = $null
    $SC = $null
    
    try {
        if ($M -eq "GET") {
            $Re = Invoke-WebRequest -Uri $U -Headers $H -ErrorAction Stop
        } else {
            $Re = Invoke-WebRequest -Uri $U -Method $M -Headers $H -Body $Bo -ErrorAction Stop
        }
        $S = "PASS"
        $script:P++
    } catch {
        # Check if we have a response object with status code
        if ($_.Exception.Response -ne $null) {
            $SC = [int]$_.Exception.Response.StatusCode
            if ($SC -in (200,201)) { 
                # Success response, try to extract body
                try {
                    $stream = $_.Exception.Response.GetResponseStream()
                    $streamReader = New-Object System.IO.StreamReader($stream)
                    $body = $streamReader.ReadToEnd()
                    $streamReader.Close()
                    $stream.Close()
                    
                    # Create a response-like object
                    $Re = @{Content=$body; StatusCode=$SC}
                    $S = "PASS"
                    $script:P++
                } catch {
                    $script:F++
                }
            } else {
                $script:F++
            }
        } else {
            $script:F++
        }
    }
    
    $C = if ($S -eq "PASS") { "Green" } else { "Red" }
    Write-Host "[$S] $N.$($Na.PadRight(25)) " -ForegroundColor $C -NoNewline
    try { 
        if ($S -eq "PASS" -and $Re -and $Re.Content) {
            Write-Host "-> $($Re.Content | ConvertFrom-Json | ConvertTo-Json -Depth 1 | Select-Object -First 1)" 
        } else {
            Write-Host ""
        }
    } catch { Write-Host "" }
    if ($S -eq "PASS" -and $Re -and $Re.Content) { 
        try { return $Re.Content | ConvertFrom-Json } catch {} 
    }
}

# Headers
$H = @{"Content-Type"="application/json"}
$AH = @{}

# 1-4: Auth
Write-Host "--- AUTHENTICATION ---" -ForegroundColor Yellow
$R = T 1 "Register" "$Base/auth/register" "POST" $H (@{email=$Email;password=$Pass;confirmPassword=$Pass;firstName="T";lastName="U"}|ConvertTo-Json)
$Tok = $R.token
$AH = @{"Authorization"="Bearer $Tok";"Content-Type"="application/json"}

T 2 "Login" "$Base/auth/login" "POST" $H (@{email=$Email;password=$Pass}|ConvertTo-Json) | Out-Null
T 3 "Get Me" "$Base/auth/me" "GET" $AH | Out-Null
T 4 "Update Profile" "$Base/auth/profile" "PATCH" $AH (@{firstName="Up"}|ConvertTo-Json) | Out-Null

# 5-9: Banks
Write-Host "--- BANKS ---" -ForegroundColor Yellow
$R = T 5 "Connect Bank" "$Base/banks/connect" "POST" $AH (@{bankName="BNA";institutionId="b1";accessToken="t1"}|ConvertTo-Json)
$BId = $R.bankConnection.id

T 6 "Connect 2nd" "$Base/banks/connect" "POST" $AH (@{bankName="ATB";institutionId="b2";accessToken="t2"}|ConvertTo-Json) | Out-Null
T 7 "List Banks" "$Base/banks" "GET" $AH | Out-Null
T 8 "Get Bank" "$Base/banks/$BId" "GET" $AH | Out-Null
T 9 "Sync Bank" "$Base/banks/$BId/sync" "POST" $AH | Out-Null

# 10-14: Accounts
Write-Host "--- ACCOUNTS ---" -ForegroundColor Yellow
$R = T 10 "Create Account" "$Base/accounts" "POST" $AH (@{bankConnectionId=$BId;accountName="Main";accountNumber="A_$(Get-Random)";accountType="checking"}|ConvertTo-Json)
$AId = $R.account._id

T 11 "Create 2nd Acc" "$Base/accounts" "POST" $AH (@{bankConnectionId=$BId;accountName="Sav";accountNumber="A_$(Get-Random)";accountType="savings"}|ConvertTo-Json) | Out-Null
T 12 "List Accounts" "$Base/accounts" "GET" $AH | Out-Null
T 13 "Get Account" "$Base/accounts/$AId" "GET" $AH | Out-Null
T 14 "Update Account" "$Base/accounts/$AId" "PUT" $AH (@{accountName="Prim"}|ConvertTo-Json) | Out-Null

# 15-19: Categories
Write-Host "--- CATEGORIES ---" -ForegroundColor Yellow
T 15 "List Categories" "$Base/categories" "GET" $AH | Out-Null
$R = T 16 "Create Category" "$Base/categories" "POST" $AH (@{name="Food";icon="F"}|ConvertTo-Json)
$CId = $R.category._id

T 17 "Get Category" "$Base/categories/$CId" "GET" $AH | Out-Null
T 18 "Update Category" "$Base/categories/$CId" "PUT" $AH (@{name="Eat"}|ConvertTo-Json) | Out-Null
T 19 "Create 2nd Cat" "$Base/categories" "POST" $AH (@{name="Trans";icon="T"}|ConvertTo-Json) | Out-Null

# 20-27: Transactions
Write-Host "--- TRANSACTIONS ---" -ForegroundColor Yellow
$R = T 20 "Create Txn" "$Base/transactions" "POST" $AH (@{accountId=$AId;type="debit";amount=100;description="T"}|ConvertTo-Json)
$TId = $R.transaction._id

T 21 "Create Txn 2" "$Base/transactions" "POST" $AH (@{accountId=$AId;type="credit";amount=500;description="I"}|ConvertTo-Json) | Out-Null
T 22 "Create Txn 3" "$Base/transactions" "POST" $AH (@{accountId=$AId;type="debit";amount=50;description="F"}|ConvertTo-Json) | Out-Null
T 23 "List Txns" "$Base/transactions" "GET" $AH | Out-Null
T 24 "Filter Txns" "$Base/transactions?type=debit" "GET" $AH | Out-Null
T 25 "Get Txn" "$Base/transactions/$TId" "GET" $AH | Out-Null
T 26 "Update Txn" "$Base/transactions/$TId" "PATCH" $AH (@{description="U"}|ConvertTo-Json) | Out-Null
T 27 "Txn Stats" "$Base/transactions/stats" "GET" $AH | Out-Null

# Summary
Write-Host "`n=== RESULT ===" -ForegroundColor Cyan
Write-Host "Passed: $($script:P) / 27" -ForegroundColor Green
Write-Host "Failed: $($script:F) / 27" -ForegroundColor Red
