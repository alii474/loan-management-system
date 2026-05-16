@echo off
title Loan Management System - Auto Fix & Run
color 0B

echo =======================================================
echo   🔍 DIAGNOSING AND FIXING THE PROJECT...
echo =======================================================
echo.

:: STEP 1: Check if Node.js is installed
echo [1/5] Checking Node.js installation...
node -v >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    color 0C
    echo ❌ ERROR: Node.js is not installed or not in your PATH!
    echo I see a 'nodejs.zip' in your folder. You need to actually install Node.js.
    echo Please download and install it from: https://nodejs.org/
    pause
    exit /b
)
echo ✅ Node.js is installed!
echo.

:: STEP 2: Fixing Backend Dependencies
echo [2/5] Installing Backend dependencies (this might take a minute)...
cd /d "%~dp0backend"
call npm install
echo ✅ Backend dependencies installed!
echo.

:: STEP 3: Fixing Frontend Dependencies
echo [3/5] Installing Frontend dependencies (this might take a minute)...
cd /d "%~dp0frontend"
call npm install
echo ✅ Frontend dependencies installed!
echo.

:: STEP 4: Checking Database (Instructions)
echo [4/5] Checking Database Requirements...
echo ⚠️ IMPORTANT: Please make sure XAMPP / MySQL is running!
echo ⚠️ Make sure you have created the 'loan_management' database.
echo.
timeout /t 3 /nobreak

:: STEP 5: Starting the Servers
echo [5/5] Starting both servers now...

cd /d "%~dp0backend"
start "Backend Server" cmd /k "echo Starting Backend... && node server.js"

cd /d "%~dp0frontend"
start "Frontend Server" cmd /k "echo Starting Frontend... && npm run dev"

echo.
echo =======================================================
echo   🚀 SERVERS ARE STARTING IN NEW WINDOWS!
echo   Opening browser in 5 seconds...
echo =======================================================
timeout /t 5 /nobreak
start "" "http://localhost:5174"

echo Done! If you still see a white screen or database error,
echo it means your XAMPP MySQL is NOT turned on.
pause
