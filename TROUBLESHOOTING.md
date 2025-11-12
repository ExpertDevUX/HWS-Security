# Troubleshooting Connection Issues

## "Connection Refused" Error

If you see "connection refused" when trying to access http://localhost:3000:

### Quick Fix

1. **Double-click `restart-server.bat`** - This will:
   - Stop all running Node.js processes
   - Remove lock files
   - Start a fresh server

### Manual Fix

1. **Stop all Node.js processes:**
   ```powershell
   taskkill /F /IM node.exe
   ```

2. **Remove the lock file:**
   ```powershell
   Remove-Item ".next\dev\lock" -Force
   ```

3. **Restart the server:**
   ```powershell
   $env:PATH += ";C:\Program Files\nodejs"
   npm run dev
   ```

### Check Server Status

1. **See if port 3000 is in use:**
   ```powershell
   netstat -ano | findstr :3000
   ```

2. **Check for Node.js processes:**
   ```powershell
   Get-Process | Where-Object {$_.ProcessName -like "*node*"}
   ```

### Common Issues

#### Port Already in Use
- Next.js will automatically use port 3001, 3002, etc.
- Check the terminal output for the actual port number
- Or kill the process using port 3000 and restart

#### Server Still Compiling
- Wait 30-60 seconds after starting
- Check the terminal for compilation progress
- Look for "Ready" message in the terminal

#### Lock File Error
- Delete `.next\dev\lock` file
- Restart the server

#### Windows Firewall
- Windows Firewall might be blocking the connection
- Try accessing: http://127.0.0.1:3000 instead of localhost
- Or temporarily disable firewall to test

### Alternative Ports

If port 3000 doesn't work, try:
- http://localhost:3001
- http://localhost:3002
- http://127.0.0.1:3000

The terminal will show which port is actually being used.

### Still Not Working?

1. Check the terminal window for error messages
2. Look for compilation errors (red text)
3. Make sure all dependencies are installed: `npm install --legacy-peer-deps`
4. Try deleting `.next` folder and restarting:
   ```powershell
   Remove-Item -Recurse -Force .next
   npm run dev
   ```

