# Allowance Management Service - Development Mode

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Allowance Management Service - Dev Mode" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Start Backend
Write-Host "1. Starting Backend..." -ForegroundColor Yellow

# Start Backend (New PowerShell Window)
Start-Process powershell -ArgumentList "-NoExit", "-Command", @"
cd '$PWD\backend'
Write-Host 'Starting Backend Server...' -ForegroundColor Green

# Check and create virtual environment
if (!(Test-Path 'venv')) {
    Write-Host 'Creating virtual environment...' -ForegroundColor Yellow
    python -m venv venv
}

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Install dependencies
Write-Host 'Installing dependencies...' -ForegroundColor Yellow
pip install -q -r requirements.txt

# Run server
Write-Host ''
Write-Host 'Backend Server: http://localhost:8000' -ForegroundColor Green
Write-Host 'API Docs: http://localhost:8000/docs' -ForegroundColor Green
Write-Host ''
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
"@

# Wait a moment
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "2. Starting Frontend..." -ForegroundColor Yellow

# Start Frontend (New PowerShell Window)
Start-Process powershell -ArgumentList "-NoExit", "-Command", @"
cd '$PWD\frontend'
Write-Host 'Starting Frontend Server...' -ForegroundColor Green

# Install Node modules
if (!(Test-Path 'node_modules')) {
    Write-Host 'Installing dependencies... (This may take a while)' -ForegroundColor Yellow
    npm install
}

# Run dev server
Write-Host ''
Write-Host 'Frontend Server: http://localhost:5173' -ForegroundColor Green
Write-Host ''
npm run dev
"@

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Servers Started!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "Backend: http://localhost:8000" -ForegroundColor Green
Write-Host "API Docs: http://localhost:8000/docs" -ForegroundColor Green
Write-Host ""
Write-Host "Press Ctrl+C in each window to stop" -ForegroundColor Yellow
