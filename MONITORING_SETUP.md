# 📊 Grafana & Prometheus Monitoring Setup Guide

Complete guide to set up monitoring for the Bank Account Aggregator backend without Docker.

---

## 📥 Installation Steps

### Step 1: Download Prometheus (Windows)

1. Visit: https://prometheus.io/download/
2. Download the latest Windows binary (e.g., `prometheus-X.X.X.windows-amd64.zip`)
3. Extract to: `C:\prometheus` or your preferred location
4. **Important**: Keep the path simple without spaces

### Step 2: Download Grafana (Windows)

1. Visit: https://grafana.com/grafana/download
2. Download the latest Windows standalone installer
3. Run the installer with default settings
4. Grafana will be installed to: `C:\Program Files\GrafanaLabs\grafana`

### Step 3: Verify Installations

```powershell
# Check Prometheus version
C:\prometheus\prometheus.exe --version

# Check Grafana is installed
Get-Item "C:\Program Files\GrafanaLabs\grafana"
```

---

## ⚙️ Configuration

### Copy Prometheus Configuration

```powershell
# Copy the prometheus.yml to the Prometheus folder
Copy-Item "c:\Users\Nadhir\Desktop\bank\prometheus.yml" `
  -Destination "C:\prometheus\prometheus.yml" `
  -Force
```

The configuration file is already set up to scrape metrics from:
- **Backend API**: `http://localhost:5000/metrics`
- **Prometheus Self**: `http://localhost:9090`

---

## 🚀 Starting the Services

### Method 1: Manual Start (Recommended for Testing)

#### Terminal 1: Start Backend
```powershell
cd c:\Users\Nadhir\Desktop\bank\backend
npm install prom-client  # Install metrics library
npm run dev
```

Expected output:
```
╔════════════════════════════════════════════╗
║   🏦 Bank Account Aggregator - Backend      ║
║   Server running on port 5000              ║
║   Environment: development                  ║
╚════════════════════════════════════════════╝
```

#### Terminal 2: Start Prometheus
```powershell
cd C:\prometheus
.\prometheus.exe --config.file=prometheus.yml
```

Expected output:
```
level=info ts=2024-01-15T10:30:00.000Z msg="Server is ready to receive web requests."
```

Access Prometheus UI: http://localhost:9090

#### Terminal 3: Start Grafana
```powershell
# On Windows, Grafana might auto-start. If not:
# Run: C:\Program Files\GrafanaLabs\grafana\bin\grafana-server.exe
# Or start via services: services.msc → Grafana
```

Access Grafana UI: http://localhost:3000
- Default login: **admin / admin**
- Change password on first login

---

## 🔌 Configure Grafana Data Source

### Step 1: Add Prometheus as Data Source

1. Open Grafana: http://localhost:3000
2. Login with admin credentials
3. Go to **Configuration → Data Sources**
4. Click **Add data source**
5. Select **Prometheus**
6. Configure:
   - Name: `Prometheus`
   - URL: `http://localhost:9090`
   - Access: `Browser`
   - Click **Save & Test**

---

## 📊 Create Grafana Dashboards

### Quick Dashboard: Import JSON

1. In Grafana, click **+** → **Import**
2. Paste the JSON configuration below or upload a file
3. Select the Prometheus data source
4. Click **Import**

### Manual Dashboard Creation

#### Dashboard 1: API Performance

1. Create new Dashboard
2. Add the following panels:

**Panel 1: Request Rate**
```
Query: rate(http_requests_total[1m])
Panel Type: Graph
```

**Panel 2: Error Rate**
```
Query: rate(http_requests_total{status_code=~"4.."|"5.."}[1m])
Panel Type: Graph
Title: Error Rate
```

**Panel 3: Response Time (p95)**
```
Query: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))
Panel Type: Graph
Title: Response Time (95th percentile)
```

**Panel 4: Total Requests**
```
Query: http_requests_total
Panel Type: Stat
```

#### Dashboard 2: Database Performance

**Panel 1: DB Operations Rate**
```
Query: rate(db_operations_total[1m])
Panel Type: Graph
```

**Panel 2: DB Operation Duration**
```
Query: histogram_quantile(0.95, rate(db_operation_duration_seconds_bucket[5m]))
Panel Type: Graph
Title: DB Operation Duration (p95)
```

**Panel 3: Active Connections**
```
Query: db_active_connections
Panel Type: Gauge
```

#### Dashboard 3: Authentication & Users

**Panel 1: Auth Attempts**
```
Query: rate(auth_attempts_total[5m])
Panel Type: Graph
```

**Panel 2: Active Users**
```
Query: active_users
Panel Type: Stat
```

**Panel 3: Transactions Processed**
```
Query: rate(transactions_processed_total[1m])
Panel Type: Graph
```

---

## 🧪 Testing with Sample Data

### Generate API Traffic

Run this PowerShell script to generate test requests:

```powershell
# test-api.ps1

$baseUrl = "http://localhost:5000"

# Register a user
$user = @{
    firstName = "Test"
    lastName = "User"
    email = "test$(Get-Random)@example.com"
    password = "password123"
    confirmPassword = "password123"
} | ConvertTo-Json

Write-Host "Registering user..."
$response = Invoke-WebRequest -Uri "$baseUrl/api/auth/register" `
    -Method POST `
    -ContentType "application/json" `
    -Body $user

$token = ($response.Content | ConvertFrom-Json).token
Write-Host "Token: $token"

# Login
$loginData = @{
    email = $user | ConvertFrom-Json | Select-Object -ExpandProperty email
    password = "password123"
} | ConvertTo-Json

Write-Host "Logging in..."
$loginResponse = Invoke-WebRequest -Uri "$baseUrl/api/auth/login" `
    -Method POST `
    -ContentType "application/json" `
    -Body $loginData

$token = ($loginResponse.Content | ConvertFrom-Json).token

# Get current user
Write-Host "Getting current user..."
Invoke-WebRequest -Uri "$baseUrl/api/auth/me" `
    -Method GET `
    -Headers @{ Authorization = "Bearer $token" }

# Get metrics
Write-Host "Getting metrics..."
$metrics = Invoke-WebRequest -Uri "$baseUrl/metrics" -Method GET
Write-Host "Metrics collected: $($metrics.Content.Length) bytes"
```

Save as `test-api.ps1` and run:
```powershell
cd c:\Users\Nadhir\Desktop\bank
.\test-api.ps1
```

---

## 📈 Available Metrics

### HTTP Metrics
- `http_requests_total` - Total HTTP requests by method, route, status
- `http_request_duration_seconds` - Request duration distribution
- `http_requests_in_progress` - Current in-flight requests

### Database Metrics
- `db_operations_total` - Total DB operations
- `db_operation_duration_seconds` - DB operation duration
- `db_active_connections` - Active connection count

### Application Metrics
- `api_errors_total` - API errors by type
- `auth_attempts_total` - Authentication attempts
- `active_users` - Current active users
- `transactions_processed_total` - Processed transactions

### System Metrics (Auto-collected)
- `process_cpu_seconds_total` - CPU usage
- `process_resident_memory_bytes` - Memory usage
- `nodejs_gc_duration_seconds` - Garbage collection

---

## 🔍 Accessing Prometheus Query Language (PromQL)

### Basic Queries in Prometheus UI

1. Go to http://localhost:9090
2. Click **Graph**
3. Try these queries:

```promql
# Request rate (requests per second)
rate(http_requests_total[1m])

# Error percentage
(rate(http_requests_total{status_code=~"[45].."}[5m]) / rate(http_requests_total[5m])) * 100

# 95th percentile response time
histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))

# Top routes by request count
topk(5, rate(http_requests_total[1m]))

# Failed requests
rate(http_requests_total{status_code=~"[45].."}[1m])
```

---

## 🐛 Troubleshooting

### Issue: Prometheus can't connect to API
```
Error: no metric found at localhost:5000
```
**Solution:**
- Ensure backend is running: `npm run dev`
- Check metrics endpoint: http://localhost:5000/metrics
- Verify prometheus.yml has correct target

### Issue: Grafana won't start
```
Error: Service not found
```
**Solution:**
```powershell
# Manually start Grafana
cd "C:\Program Files\GrafanaLabs\grafana\bin"
.\grafana-server.exe
```

### Issue: No data in Grafana
**Solutions:**
1. Wait 15-30 seconds for Prometheus to scrape metrics
2. Check Prometheus → Status → Targets (should show "UP")
3. Generate API traffic using test script
4. Verify data source connection in Grafana

### Issue: Prometheus scrape failing
Go to http://localhost:9090 → Status → Targets
If status is RED, check:
- Backend is running on port 5000
- `/metrics` endpoint responds (curl http://localhost:5000/metrics)
- Network connectivity (no firewall blocking)

---

## ⚡ Performance Tips

### Optimize Metrics Collection
Edit `prometheus.yml`:
```yaml
scrape_configs:
  - job_name: 'bank-aggregator'
    scrape_interval: 30s      # Increase for less CPU usage
    scrape_timeout: 10s
```

### Reduce Data Retention
Edit startup flags:
```powershell
.\prometheus.exe --config.file=prometheus.yml --storage.tsdb.retention.time=7d
```

---

## 🎯 Next Steps

1. ✅ Backend with metrics enabled
2. ✅ Prometheus collecting data
3. ✅ Grafana visualizing metrics
4. Generate API traffic using test script
5. Create custom alerts
6. Export dashboards for production

---

## 📚 Useful Links

- Prometheus Docs: https://prometheus.io/docs/
- Grafana Docs: https://grafana.com/docs/grafana/latest/
- PromQL Guide: https://prometheus.io/docs/prometheus/latest/querying/basics/
- prom-client (Node.js): https://github.com/siimon/prom-client

---

## 💡 Pro Tips

### Access Services Quickly
Create batch files for easy startup:

**start-all.bat**
```batch
@echo off
start "Backend" cmd /k "cd /d c:\Users\Nadhir\Desktop\bank\backend && npm run dev"
start "Prometheus" cmd /k "cd /d C:\prometheus && prometheus.exe --config.file=prometheus.yml"
start "Grafana" cmd /k "start http://localhost:3000"
pause
```

### Monitor Multiple Metrics
Create a summary dashboard with:
- Request throughput
- Error rate
- Response times
- Database performance
- System resources

### Set Up Alerts (Advanced)
Create `alert_rules.yml`:
```yaml
groups:
  - name: api_alerts
    rules:
      - alert: HighErrorRate
        expr: rate(http_requests_total{status_code=~"[45].."}[5m]) > 0.05
        for: 5m
        annotations:
          summary: "High error rate detected"
```

---

**Monitoring is now ready! Start generating traffic and watch the metrics flow! 📊**
