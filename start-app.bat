@echo off
title Loan Management System - Launcher
color 0A
echo ============================================
echo   LOAN MANAGEMENT SYSTEM - STARTING UP
echo ============================================
echo.
echo [1/2] Starting Backend Server (Port 5001)...
start "Backend - Node.js (Port 5001)" cmd /k "cd /d "%~dp0backend" && echo Backend starting... && node server.js"

echo [2/2] Starting Frontend Dev Server (Port 5173)...
start "Frontend - Vite (Port 5173)" cmd /k "cd /d "%~dp0frontend" && echo Frontend starting... && npm run dev"

echo.
echo ============================================
echo   Both servers are starting in new windows!
echo   Wait 5 seconds then your browser will open
echo ============================================
echo.
timeout /t 5 /nobreak

start "" "http://localhost:5174"

echo Done! App opened in browser.
echo Close this window when finished.
pause
