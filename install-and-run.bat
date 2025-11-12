@echo off
title Installing and Running Application
color 0A

echo ========================================
echo   Installing Dependencies
echo ========================================
echo.

set "NODE_PATH=C:\Program Files\nodejs"
set "PATH=%NODE_PATH%;%PATH%"

REM Check if Node.js exists
if not exist "%NODE_PATH%\node.exe" (
    echo ERROR: Node.js not found at %NODE_PATH%
    echo.
    echo Please verify Node.js is installed at: C:\Program Files\nodejs
    echo.
    pause
    exit /b 1
)

echo Node.js found at: %NODE_PATH%
"%NODE_PATH%\node.exe" --version
echo.

echo Installing npm packages...
echo This may take a few minutes...
echo (Using --legacy-peer-deps to resolve dependency conflicts)
echo.
call "%NODE_PATH%\npm.cmd" install --legacy-peer-deps

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Installation failed!
    echo Please check the error messages above.
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Installation Complete!
echo ========================================
echo.
echo Starting development server...
echo.
echo The application will open at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

call "%NODE_PATH%\npm.cmd" run dev

pause

