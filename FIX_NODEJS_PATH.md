# Fix Node.js PATH Issue

## Problem
Node.js is installed but not accessible from command line because it's not in your system PATH.

## Quick Fix (Temporary - For This Session Only)

Just double-click **`install-and-run.bat`** - it will automatically use the correct path!

## Permanent Fix (Recommended)

Add Node.js to your system PATH so you can use `npm` and `node` commands anywhere:

### Method 1: Using System Properties (Easiest)

1. Press `Windows Key + R`
2. Type: `sysdm.cpl` and press Enter
3. Click the **"Advanced"** tab
4. Click **"Environment Variables"**
5. Under **"System variables"**, find and select **"Path"**
6. Click **"Edit"**
7. Click **"New"**
8. Type: `C:\Program Files\nodejs`
9. Click **"OK"** on all windows
10. **Close and reopen** your terminal/PowerShell
11. Test by typing: `node --version`

### Method 2: Using PowerShell (Run as Administrator)

```powershell
[Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\Program Files\nodejs", "Machine")
```

Then close and reopen your terminal.

### Method 3: Quick Test (Current Session Only)

In your current PowerShell window, run:
```powershell
$env:Path += ";C:\Program Files\nodejs"
node --version
npm --version
```

## Verify It Works

After adding to PATH, open a NEW terminal and run:
```bash
node --version
npm --version
```

Both commands should show version numbers.

## Alternative: Use the Batch Files

If you don't want to modify PATH, you can always use:
- **`install-and-run.bat`** - Installs dependencies and runs the app
- **`run.bat`** - Just runs the app (after dependencies are installed)

These scripts automatically use the correct Node.js path.

