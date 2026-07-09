@echo off
title BoxOffice India Dev Server
echo ========================================================
echo               BoxOffice India Dev Server
echo ========================================================
echo.
echo [1/2] Installing Node.js packages...
call npm install
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] npm install failed.
    echo Please make sure Node.js (with npm) is installed on your Windows machine.
    echo You can download it from: https://nodejs.org/
    echo.
    pause
    exit /b %errorlevel%
)
echo.
echo [2/2] Starting Next.js development server...
echo Dev server will start at: http://localhost:3000
echo.
call npm run dev
pause
