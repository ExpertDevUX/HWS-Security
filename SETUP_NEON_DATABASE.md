# Setting Up Neon Database Connection

## Step 1: Create .env.local File

Create a file named `.env.local` in the root directory of your project with the following content:

```env
# Database Configuration
DATABASE_TYPE=neon

# Neon PostgreSQL Connection String
DATABASE_URL=postgresql://neondb_owner:npg_dwnizqS3cNj6@ep-frosty-river-ad97tq70-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

## Step 2: Restart Your Development Server

After creating the `.env.local` file:

1. Stop the current server (Ctrl+C in the terminal)
2. Restart it:
   ```powershell
   $env:PATH += ";C:\Program Files\nodejs"
   npm run dev
   ```

Or double-click `restart-server.bat`

## Step 3: Initialize Database Tables

Once the server is running:

### Option A: Via Admin Dashboard (Recommended)
1. Go to http://localhost:3000/admin/dashboard
2. Sign in with:
   - Email: `admin@blog.com`
   - Password: `admin123`
3. If you see a database connection error, click the **"Initialize DB"** button
4. Wait for the success message

### Option B: Via API
Make a POST request to:
```
http://localhost:3000/api/db/init
```

You can use PowerShell:
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/db/init" -Method POST
```

## Step 4: Verify Connection

1. Go to the Admin Dashboard
2. Check the "Database Status" card
3. It should show:
   - Database Type: neon
   - Connection Status: Connected (green)

## What Gets Created

The initialization will create two tables:

### `users_sync`
- Stores user accounts
- Fields: id, email, name, raw_json, created_at, updated_at

### `blog_posts`
- Stores blog posts
- Fields: id, title, content, category, status, image, author, views, created_at, updated_at

## Troubleshooting

### Connection Refused
- Check your internet connection
- Verify the connection string is correct
- Make sure Neon database is active (not paused)

### SSL/TLS Errors
- The connection string includes `sslmode=require` which is correct for Neon
- If you see SSL errors, check your firewall settings

### Table Already Exists
- If tables already exist, initialization will skip creating them
- This is safe and won't cause errors

### Still Having Issues?
1. Check the terminal for error messages
2. Verify the DATABASE_URL in `.env.local`
3. Test the connection using `test-neon-connection.js`:
   ```powershell
   node test-neon-connection.js
   ```

## Security Note

⚠️ **Important**: The `.env.local` file contains sensitive credentials. It's already in `.gitignore` so it won't be committed to git. Never share this file or commit it to version control.

