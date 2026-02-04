@echo off
REM Quick Start Script for Mini CRM v2.0 (Windows)
REM Run this script to start the entire application

echo.
echo ========================================
echo   Mini CRM v2.0 - Quick Start (Windows)
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed. Please install Node.js v14+
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo √ Node.js version: %NODE_VERSION%
echo.

echo ========================================
echo   Installing Dependencies
echo ========================================
echo.

REM Install backend dependencies
echo Installing backend dependencies...
cd server
call npm install >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo √ Backend dependencies installed
) else (
    echo X Failed to install backend dependencies
    exit /b 1
)
cd ..

echo.

REM Install frontend dependencies
echo Installing frontend dependencies...
cd client
call npm install >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo √ Frontend dependencies installed
) else (
    echo X Failed to install frontend dependencies
    exit /b 1
)
cd ..

echo.
echo ========================================
echo   Starting Mini CRM
echo ========================================
echo.
echo Backend will start on: http://localhost:5000
echo Frontend will start on: http://localhost:3000
echo.

REM Start backend
echo Starting backend server...
start "Mini CRM Backend" cmd /k "cd server && npm run dev"
timeout /t 3 /nobreak

REM Start frontend
echo Starting frontend server...
start "Mini CRM Frontend" cmd /k "cd client && npm start"

echo.
echo ========================================
echo   Mini CRM is running!
echo ========================================
echo.
echo ^> Open in browser: http://localhost:3000
echo.
echo ^> Default test credentials:
echo    Email: test@example.com
echo    Password: Test123456
echo.
echo ^> Two new windows have been opened:
echo    1. Backend server (port 5000)
echo    2. Frontend server (port 3000)
echo.
echo ^> Close the windows to stop the application
echo.

pause
