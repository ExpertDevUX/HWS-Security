@echo off
title Restarting Development Server
color 0C

echo ========================================
echo   Stopping Existing Servers
echo ========================================
echo.

REM Kill any Node.js processes
taskkill /F /IM node.exe >nul 2>&1

REM Remove lock file
if exist ".next\dev\lock" (
    del /F /Q ".next\dev\lock" >nul 2>&1
    echo Lock file removed.
)

echo Waiting for processes to terminate...
timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo   Starting Fresh Server
echo ========================================
echo.

set "NODE_PATH=C:\Program Files\nodejs"
set "PATH=%NODE_PATH%;%PATH%"

echo Starting development server...
echo The app will be available at http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

echo Starting server with Turbopack...
call "%NODE_PATH%\npm.cmd" run dev

pause

