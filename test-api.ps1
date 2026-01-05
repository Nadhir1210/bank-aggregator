# Bank Account Aggregator - API Test Script
# This script generates traffic to test the monitoring system

param(
    [int]$Duration = 60,  # Duration in seconds
    [int]$Interval = 2    # Interval between requests in seconds
)

$baseUrl = "http://localhost:5000"
$stopwatch = [System.Diagnostics.Stopwatch]::StartNew()

Write-Host "🚀 Starting API Load Test"
Write-Host "Duration: $Duration seconds"
Write-Host "Interval: $Interval seconds between requests"
Write-Host ""

$requestCount = 0
$successCount = 0
$errorCount = 0
$token = ""

function Get-TestToken {
    try {
        $email = "testuser$(Get-Random -Minimum 1000 -Maximum 9999)@test.com"
        
        $registerData = @{
            firstName = "Test"
            lastName = "User"
            email = $email
            password = "TestPass123!"
            confirmPassword = "TestPass123!"
        } | ConvertTo-Json
        
        $response = Invoke-WebRequest -Uri "$baseUrl/api/auth/register" `
            -Method POST `
            -ContentType "application/json" `
            -Body $registerData `
            -ErrorAction SilentlyContinue
        
        if ($response.StatusCode -eq 201) {
            $content = $response.Content | ConvertFrom-Json
            return $content.token
        }
    }
    catch {
        return ""
    }
}

function Test-Endpoint {
    param(
        [string]$Method,
        [string]$Endpoint,
        [string]$Token = ""
    )
    
    try {
        $headers = @{
            "Content-Type" = "application/json"
        }
        
        if ($Token) {
            $headers["Authorization"] = "Bearer $Token"
        }
        
        $response = Invoke-WebRequest `
            -Uri "$baseUrl$Endpoint" `
            -Method $Method `
            -Headers $headers `
            -TimeoutSec 5 `
            -ErrorAction SilentlyContinue
        
        return $response.StatusCode
    }
    catch {
        return 0
    }
}

# Get initial token
$token = Get-TestToken
if (-not $token) {
    Write-Host "⚠️  Could not get authentication token. Testing public endpoints only."
}

Write-Host "Testing endpoints:"
Write-Host ""

while ($stopwatch.Elapsed.TotalSeconds -lt $Duration) {
    
    # Test health check (public)
    $status = Test-Endpoint -Method GET -Endpoint "/api/health"
    if ($status -eq 200) { $successCount++ } else { $errorCount++ }
    $requestCount++
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Health Check: $status" -ForegroundColor $(if ($status -eq 200) { 'Green' } else { 'Red' })
    
    Start-Sleep -Seconds $Interval
    
    # Test metrics (public)
    $status = Test-Endpoint -Method GET -Endpoint "/metrics"
    if ($status -eq 200) { $successCount++ } else { $errorCount++ }
    $requestCount++
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Metrics: $status" -ForegroundColor $(if ($status -eq 200) { 'Green' } else { 'Red' })
    
    Start-Sleep -Seconds $Interval
    
    # If we have token, test protected endpoints
    if ($token) {
        # Test auth/me
        $status = Test-Endpoint -Method GET -Endpoint "/api/auth/me" -Token $token
        if ($status -eq 200) { $successCount++ } else { $errorCount++ }
        $requestCount++
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Auth/Me: $status" -ForegroundColor $(if ($status -eq 200) { 'Green' } else { 'Red' })
        
        Start-Sleep -Seconds $Interval
        
        # Test categories
        $status = Test-Endpoint -Method GET -Endpoint "/api/categories/" -Token $token
        if ($status -eq 200) { $successCount++ } else { $errorCount++ }
        $requestCount++
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Categories: $status" -ForegroundColor $(if ($status -eq 200) { 'Green' } else { 'Red' })
        
        Start-Sleep -Seconds $Interval
    }
    
    if ($stopwatch.Elapsed.TotalSeconds -ge $Duration) {
        break
    }
}

$stopwatch.Stop()

Write-Host ""
Write-Host "================================"
Write-Host "✅ Test Complete!"
Write-Host "================================"
Write-Host "Total Requests: $requestCount"
Write-Host "Success: $successCount"
Write-Host "Errors: $errorCount"
Write-Host "Success Rate: $(($successCount / $requestCount * 100).ToString('F2'))%"
Write-Host "Duration: $($stopwatch.Elapsed.TotalSeconds.ToString('F2')) seconds"
Write-Host ""
Write-Host "📊 View metrics:"
Write-Host "  Prometheus: http://localhost:9090"
Write-Host "  Grafana: http://localhost:3000"
Write-Host ""
