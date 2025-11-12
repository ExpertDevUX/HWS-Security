# PowerShell Script for Application Setup

# --- Configuration ---
$NodePath = "C:\Program Files\nodejs"
$ProjectRoot = $PSScriptRoot

# --- Helper Functions ---
function Check-NodeExists {
    if (-not (Test-Path -Path "$NodePath\node.exe")) {
        Write-Host "ERROR: Node.js not found at $NodePath" -ForegroundColor Red
        Write-Host "Please ensure Node.js is installed at the correct location." -ForegroundColor Yellow
        pause
        exit 1
    }
    Write-Host "Node.js found at: $NodePath" -ForegroundColor Green
    & "$NodePath\node.exe" --version
}

function Install-Dependencies {
    Write-Host "Installing npm packages..." -ForegroundColor Cyan
    Write-Host "This may take a few minutes..."
    & "$NodePath\npm.cmd" install --legacy-peer-deps
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Installation failed!" -ForegroundColor Red
        pause
        exit 1
    }
    Write-Host "Installation Complete!" -ForegroundColor Green
}

function Start-Server {
    Write-Host "Starting development server..." -ForegroundColor Cyan
    Write-Host "The application will be available at http://localhost:3000"
    Write-Host "Press Ctrl+C to stop the server."
    & "$NodePath\npm.cmd" run dev
}

function Restart-Server {
    Write-Host "Restarting development server..." -ForegroundColor Cyan
    
    # Stop existing Node.js processes
    Get-Process "node" -ErrorAction SilentlyContinue | Stop-Process -Force
    
    # Remove lock file
    $LockFile = Join-Path -Path $ProjectRoot -ChildPath ".next\dev\lock"
    if (Test-Path -Path $LockFile) {
        Remove-Item -Path $LockFile -Force
        Write-Host "Lock file removed."
    }
    
    Start-Sleep -Seconds 2
    Start-Server
}

# --- Main Execution ---
Set-Location -Path $ProjectRoot

Check-NodeExists
Install-Dependencies
Start-Server