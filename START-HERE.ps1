# Loan Management System - Auto Launcher
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  LOAN MANAGEMENT SYSTEM LAUNCHER" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$backend = Join-Path $root "backend"
$frontend = Join-Path $root "frontend"

Write-Host "`n[1/2] Starting Backend on port 5001..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$backend'; Write-Host 'BACKEND RUNNING' -ForegroundColor Green; node server.js`"" -WindowStyle Normal

Start-Sleep -Seconds 2

Write-Host "[2/2] Starting Frontend on port 5174..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$frontend'; Write-Host 'FRONTEND RUNNING' -ForegroundColor Green; npm run dev`"" -WindowStyle Normal

Write-Host "`nWaiting 6 seconds for servers to start..." -ForegroundColor Gray
Start-Sleep -Seconds 6

Write-Host "`nOpening browser at http://localhost:5173 ..." -ForegroundColor Green
Start-Process "http://localhost:5174"

Write-Host "`n[DONE] App is running!" -ForegroundColor Green
Write-Host "  Frontend: http://localhost:5174" -ForegroundColor White
Write-Host "  Backend:  http://localhost:5001" -ForegroundColor White
Write-Host "`nTest Login Credentials:" -ForegroundColor Cyan
Write-Host "  Admin: admin@loan.com / password" -ForegroundColor White
Write-Host "  User:  john@example.com / password" -ForegroundColor White
Read-Host "`nPress Enter to exit this launcher"
