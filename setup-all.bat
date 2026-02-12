@echo off
echo ========================================
echo NyayaAI - Quick Start
echo ========================================
echo.

echo Step 1: Installing Frontend Dependencies...
call npm install
echo.

echo Step 2: Installing Backend Dependencies...
cd backend
call npm install
cd ..
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo.
echo 1. Start Backend:
echo    cd backend
echo    npm run dev
echo.
echo 2. Start Frontend (in new terminal):
echo    npm run dev
echo.
echo Note: Configure backend/.env with MongoDB URI and Gmail SMTP
echo.
pause
