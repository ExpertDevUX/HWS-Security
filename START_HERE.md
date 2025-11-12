# Quick Start Guide

## Prerequisites

Make sure you have Node.js installed (version 18 or higher). You can download it from [nodejs.org](https://nodejs.org/).

## Installation & Running

### Option 1: Using npm (if you have Node.js)

```bash
npm install
npm run dev
```

### Option 2: Using pnpm (recommended)

First install pnpm globally:
```bash
npm install -g pnpm
```

Then install dependencies and run:
```bash
pnpm install
pnpm dev
```

### Option 3: Using yarn

```bash
yarn install
yarn dev
```

## Database Setup (Optional)

The application will work without a database, but for full functionality:

1. Create a `.env.local` file in the root directory
2. Add your database connection string:

```env
DATABASE_URL=your_connection_string_here
```

For Neon (PostgreSQL):
```env
DATABASE_URL=postgresql://user:password@ep-xxx-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
```

For MySQL:
```env
DATABASE_URL=mysql://user:password@localhost:3306/dbname
```

3. Visit the admin dashboard and click "Initialize DB" to create tables

## Access the Application

Once running, open your browser and go to:
- **Main site**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin/dashboard
- **Sign in**: http://localhost:3000/sign-in
  - Email: `admin@blog.com`
  - Password: `admin123`

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, Next.js will automatically use the next available port (3001, 3002, etc.)

### Database Connection Errors
- The app works without a database for basic functionality
- Database features will show connection errors until you set up DATABASE_URL
- You can initialize the database from the admin dashboard

### Module Not Found Errors
Run `npm install` (or `pnpm install`) again to ensure all dependencies are installed.

## Need Help?

Check the `DATABASE_SETUP.md` file for detailed database configuration instructions.

