# 🎯 Complete Grafana + Prometheus Testing Guide

Quick reference guide for monitoring the Bank Aggregator backend with Grafana and Prometheus.

---

## ⚡ Quick Start (5 Minutes)

### 1. Download Prometheus & Grafana

```powershell
# Prometheus
# Visit: https://prometheus.io/download/
# Download: prometheus-X.X.X.windows-amd64.zip
# Extract to: C:\prometheus

# Grafana
# Visit: https://grafana.com/grafana/download
# Download: Windows Installer
# Run installer with defaults
```

### 2. Copy Configuration

```powershell
Copy-Item "c:\Users\Nadhir\Desktop\bank\prometheus.yml" `
  -Destination "C:\prometheus\prometheus.yml" -Force
```

### 3. Start Services (3 Terminal Windows)

**Terminal 1 - Backend API:**
```powershell
cd c:\Users\Nadhir\Desktop\bank\backend
npm install prom-client
npm run dev
```

**Terminal 2 - Prometheus:**
```powershell
cd C:\prometheus
.\prometheus.exe --config.file=prometheus.yml
# Browse: http://localhost:9090
```

**Terminal 3 - Grafana:**
```powershell
# Windows: Auto-starts, or go to services.msc
# Browse: http://localhost:3000 (admin/admin)
```

### 4. Configure Grafana

1. Open http://localhost:3000
2. Login: admin / admin
3. Go to **Configuration → Data Sources**
4. Add **Prometheus**: http://localhost:9090
5. Save & Test

### 5. Import Dashboard

1. Get the JSON from `grafana-dashboard.json`
2. In Grafana: **+** → **Import**
3. Paste JSON or upload file
4. Select Prometheus datasource
5. Click Import

### 6. Generate Traffic

```powershell
cd c:\Users\Nadhir\Desktop\bank
.\test-api.ps1 -Duration 120 -Interval 2
```

---

## 🔍 Monitoring Endpoints

| Component | URL | Port | Purpose |
|-----------|-----|------|---------|
| API Metrics | http://localhost:5000/metrics | 5000 | Prometheus scrapes this |
| Prometheus | http://localhost:9090 | 9090 | Query metrics |
| Grafana | http://localhost:3000 | 3000 | Visualize metrics |
| API Health | http://localhost:5000/api/health | 5000 | Health check |

---

## 📊 Available Metrics to Monitor

### HTTP Performance
```
rate(http_requests_total[1m])                    # Requests per second
rate(http_requests_total{status_code="200"}[1m]) # Successful requests
rate(http_requests_total{status_code=~"[45].."}[1m]) # Errors
histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))  # p95 latency
```

### Database Performance
```
rate(db_operations_total[1m])                    # DB ops per second
histogram_quantile(0.95, rate(db_operation_duration_seconds_bucket[5m]))  # p95 DB latency
db_active_connections                           # Active DB connections
```

### Application Health
```
rate(auth_attempts_total[1m])                    # Auth requests
rate(transactions_processed_total[1m])           # Transactions/sec
active_users                                    # Current active users
```

### System Resources
```
process_cpu_seconds_total                       # CPU usage
process_resident_memory_bytes                   # Memory usage
process_max_fds                                 # File descriptors
```

---

## 🧪 Testing Scenarios

### Scenario 1: Normal Load Test
```powershell
.\test-api.ps1 -Duration 60 -Interval 1
```
**Expected Results:**
- Request rate: ~0.5 requests/sec
- Error rate: ~0%
- Response time: <100ms

### Scenario 2: High Load Test
```powershell
# Run multiple instances in parallel
for ($i = 1; $i -le 5; $i++) {
    Start-Job { .\test-api.ps1 -Duration 120 -Interval 1 }
}
```
**Expected Results:**
- Request rate: ~2-3 requests/sec
- Response time: <500ms
- Error rate: <5%

### Scenario 3: Stress Test
Generate continuous requests for 10+ minutes to see:
- Memory growth
- CPU usage patterns
- Database connection limits
- Cache behavior

---

## 🐛 Troubleshooting Monitoring

### Prometheus can't reach API
```
Status: DOWN in Targets page
```
**Fix:**
```powershell
# Test endpoint directly
curl http://localhost:5000/metrics

# Check API is running
curl http://localhost:5000/api/health
```

### No data in Grafana
**Steps:**
1. Wait 30 seconds (scrape interval)
2. Check Prometheus → Status → Targets
3. Verify data source in Grafana
4. Generate API traffic

### Grafana login issues
**Solution:**
```powershell
# Reset admin password
# Windows: C:\Program Files\GrafanaLabs\grafana\bin\grafana-cli.exe
# Or reinstall Grafana
```

### High memory usage
**Solution:**
```yaml
# Edit prometheus.yml
storage.tsdb.retention.time=7d  # Reduce data retention
scrape_interval: 30s             # Increase scrape interval
```

---

## 📈 Dashboard Panels Explained

### Request Rate Graph
- **What it shows**: API requests per second
- **Good range**: 0.1-1 req/sec for testing
- **Alert if**: Sudden spikes without traffic increase

### Error Rate Graph
- **What it shows**: 4xx and 5xx errors per second
- **Good range**: 0 (or very low)
- **Alert if**: Rate > 0.1 errors/sec

### Response Time Graph
- **What it shows**: 95th percentile response time
- **Good range**: <100ms
- **Alert if**: Suddenly increases

### DB Connections Gauge
- **What it shows**: Current active database connections
- **Good range**: 1-5 for single connection pool
- **Alert if**: Reaches connection limit

---

## 🔧 Advanced Monitoring

### Custom Alert Rules

Create `alert-rules.yml`:
```yaml
groups:
  - name: api_alerts
    interval: 30s
    rules:
      - alert: HighErrorRate
        expr: rate(http_requests_total{status_code=~"[45].."}[5m]) > 0.1
        for: 5m
        annotations:
          summary: "Error rate > 10%"
          
      - alert: HighLatency
        expr: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])) > 1
        for: 5m
        annotations:
          summary: "p95 latency > 1 second"
          
      - alert: DbConnectionLimit
        expr: db_active_connections > 10
        for: 1m
        annotations:
          summary: "Too many DB connections"
```

Enable in `prometheus.yml`:
```yaml
rule_files:
  - "alert-rules.yml"
```

### Custom Grafana Panels

**Panel Types Available:**
- Graph (Line, Area, Bar charts)
- Gauge (Speed-gauge style)
- Stat (Big numbers)
- Table (Data table)
- Bar Gauge (Horizontal bars)
- Heatmap (Color intensity)
- Histogram (Distribution)
- Pie Chart

---

## 🎓 Learning Path

1. ✅ **Start** - Run test-api.ps1 and watch metrics
2. ✅ **Explore** - Query metrics in Prometheus UI
3. ✅ **Visualize** - Create custom Grafana panels
4. ✅ **Alert** - Set up alert rules
5. ✅ **Optimize** - Use metrics to improve backend

---

## 💾 Backup & Export

### Export Dashboard
```
Grafana → Dashboard → Share → Export JSON
```

### Export Metrics
```
Prometheus → Graph → Export as CSV
```

### Backup Grafana
```powershell
Copy-Item "C:\Program Files\GrafanaLabs\grafana\data" `
  -Destination "C:\grafana-backup-$(Get-Date -Format 'yyyy-MM-dd')" `
  -Recurse
```

---

## 📱 Mobile Access

View dashboards on mobile:
1. Get local IP: `ipconfig | findstr IPv4`
2. On mobile: `http://<your-ip>:3000`

---

## 🚀 Production Ready

For production deployment:

1. **Change Default Credentials**
   - Grafana: Change admin password
   - Prometheus: Add basic auth

2. **Enable HTTPS**
   - Use nginx/Apache reverse proxy
   - Configure SSL certificates

3. **Increase Retention**
   - Adjust `storage.tsdb.retention`
   - Use external storage (S3, etc)

4. **Set Up Alerting**
   - Configure Alertmanager
   - Integrate with PagerDuty/Slack

5. **Monitor The Monitor**
   - Check Prometheus disk usage
   - Monitor Grafana performance
   - Set up log aggregation

---

## 📞 Quick Reference

```powershell
# Start all services
cd c:\Users\Nadhir\Desktop\bank

# Backend
cd backend && npm run dev

# Prometheus
cd ..\
C:\prometheus\prometheus.exe --config.file=prometheus.yml

# Grafana
# Windows Services → Start Grafana

# Test
.\test-api.ps1

# URLs
# API: http://localhost:5000
# Prometheus: http://localhost:9090
# Grafana: http://localhost:3000
```

---

**Happy monitoring! 📊**
