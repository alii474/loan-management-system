# Database Setup Script for Loan Management System
# This script will run all necessary SQL files to set up the database

# MySQL executable path (update if needed)
$mysqlPath = "C:\Program Files\MariaDB 12.2\bin\mysql.exe"

# Database connection details
$dbUser = "root"
$dbName = "loan_management"

# SQL files to run
$sqlFiles = @(
    "..\database_schema.sql",
    "add_unique_constraints.sql", 
    "add_reset_columns.sql",
    "add_otp_table.sql"
)

Write-Host "Setting up Loan Management System Database..." -ForegroundColor Green
Write-Host "===========================================" -ForegroundColor Green

foreach ($file in $sqlFiles) {
    if (Test-Path $file) {
        Write-Host "Running: $file" -ForegroundColor Yellow
        
        try {
            # Get file content and execute
            $sqlContent = Get-Content $file -Raw
            $sqlContent | & $mysqlPath -u $dbUser -p $dbName
            
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✅ Successfully executed: $file" -ForegroundColor Green
            } else {
                Write-Host "❌ Error executing: $file" -ForegroundColor Red
            }
        } catch {
            Write-Host "❌ Failed to execute: $file" -ForegroundColor Red
            Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
        }
        
        Write-Host ""
    } else {
        Write-Host "⚠️ File not found: $file" -ForegroundColor Yellow
    }
}

Write-Host "Database setup completed!" -ForegroundColor Green
Write-Host "===========================================" -ForegroundColor Green
Write-Host "You can now start the application:" -ForegroundColor Cyan
Write-Host "1. Backend: cd backend && npm run dev" -ForegroundColor White
Write-Host "2. Frontend: cd frontend && npm run dev" -ForegroundColor White
