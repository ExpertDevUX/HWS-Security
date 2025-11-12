@echo off
title Starting Development Server
color 0A

echo ========================================
echo   Starting Development Server
echo ========================================
echo.

set "NODE_PATH=C:\Program Files\nodejs"
set "PATH=%NODE_PATH%;%PATH%"

REM Check if Node.js exists
if not exist "%NODE_PATH%\node.exe" (
    echo ERROR: Node.js not found at %NODE_PATH%
    pause
    exit /b 1
)

REM Remove lock file if exists
if exist ".next\dev\lock" (
    del /F /Q ".next\dev\lock" >nul 2>&1
    echo Lock file removed.
)

echo Starting server...
echo.
echo The app will be available at:
echo   - http://localhost:3000
echo   - http://127.0.0.1:3000
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

echo Starting server with Turbopack...
call "%NODE_PATH%\npm.cmd" run dev

if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo   Server failed to start!
    echo ========================================
    echo.
    echo Check the error messages above.
    echo.
    pause
)

