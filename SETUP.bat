@echo off
REM GenAI Student Assessment System - Quick Start Script

echo.
echo ===============================================
echo  GenAI Student Assessment System
echo  Backend & Frontend Setup
echo ===============================================
echo.

REM Check if backend node_modules exist
if not exist "backend\node_modules" (
    echo [1/3] Installing backend dependencies...
    cd backend
    call npm install
    cd ..
    echo [✓] Backend dependencies installed
) else (
    echo [✓] Backend dependencies already installed
)

echo.
echo [2/3] Starting MongoDB...
echo If you don't have MongoDB installed locally, please:
echo - Install MongoDB from: https://www.mongodb.com/try/download/community
echo - OR use MongoDB Atlas Cloud: https://www.mongodb.com/cloud/atlas
echo.

REM Optional: Start MongoDB if installed
if exist "C:\Program Files\MongoDB\Server\*" (
    echo MongoDB found. You may need to start it manually or with: mongod
)

echo.
echo [3/3] Next Steps:
echo.
echo 1. Open TWO terminals:
echo.
echo    TERMINAL 1 - Backend Server:
echo    cd backend
echo    npm start
echo.
echo    TERMINAL 2 - Frontend:
echo    npm start
echo.
echo 2. Backend will run on: http://localhost:5000
echo 3. Frontend will run on: http://localhost:3000
echo.
echo ===============================================
echo.
pause
