# Create .env.local file with Neon database credentials
$envContent = @"
# Database Configuration
DATABASE_TYPE=neon

# Neon PostgreSQL Connection String
DATABASE_URL=postgresql://neondb_owner:npg_dwnizqS3cNj6@ep-frosty-river-ad97tq70-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
"@

$envContent | Out-File -FilePath ".env.local" -Encoding utf8 -NoNewline

Write-Host "✅ Created .env.local file with Neon database credentials!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Restart your development server" -ForegroundColor Yellow
Write-Host "2. Go to http://localhost:3000/admin/dashboard" -ForegroundColor Yellow
Write-Host "3. Click 'Initialize DB' button to create tables" -ForegroundColor Yellow
Write-Host ""
Write-Host "Or run: node initialize-neon-db.js" -ForegroundColor Yellow

