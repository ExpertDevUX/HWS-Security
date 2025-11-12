@echo off
set "NODE_PATH=C:\Program Files\nodejs"
set "PATH=%NODE_PATH%;%PATH%"

echo Checking Node.js installation...
"%NODE_PATH%\node.exe" --version
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Node.js not found at C:\Program Files\nodejs
    echo Please verify Node.js is installed correctly.
    pause
    exit /b 1
)

echo.
echo Installing dependencies...
echo (Using --legacy-peer-deps to resolve dependency conflicts)
call "%NODE_PATH%\npm.cmd" install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo.
    echo npm install failed. Please check the error messages above.
    pause
    exit /b 1
)

echo.
echo Starting development server...
echo The app will be available at http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
call "%NODE_PATH%\npm.cmd" run dev

