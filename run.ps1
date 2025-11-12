$nodePath = "C:\Program Files\nodejs"
$nodeExe = Join-Path $nodePath "node.exe"
$npmCmd = Join-Path $nodePath "npm.cmd"

# Add Node.js to PATH for this session
$env:PATH = "$nodePath;$env:PATH"

Write-Host "Checking Node.js installation..." -ForegroundColor Cyan
if (Test-Path $nodeExe) {
    $version = & $nodeExe --version
    Write-Host "Node.js found: $version" -ForegroundColor Green
} else {
    Write-Host "ERROR: Node.js not found at $nodePath" -ForegroundColor Red
    Write-Host "Please verify Node.js is installed correctly." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "`nInstalling dependencies..." -ForegroundColor Cyan
Write-Host "(Using --legacy-peer-deps to resolve dependency conflicts)" -ForegroundColor Yellow
& $npmCmd install --legacy-peer-deps
if ($LASTEXITCODE -ne 0) {
    Write-Host "`nERROR: npm install failed. Please check the error messages above." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "`nStarting development server..." -ForegroundColor Green
Write-Host "The app will be available at http://localhost:3000" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server`n" -ForegroundColor Yellow
& $npmCmd run dev

