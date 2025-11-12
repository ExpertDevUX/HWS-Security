# Database Setup Guide

This application supports both **Neon (PostgreSQL)** and **MySQL** databases. The system automatically detects the database type based on your connection string, or you can explicitly set it.

## Configuration

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Database Type (optional - auto-detects if not set)
# Options: "neon", "mysql", or "auto"
DATABASE_TYPE=auto

# Database Connection URL
DATABASE_URL=your_connection_string_here
```

### Neon (PostgreSQL) Setup

1. Sign up for a free account at [Neon](https://neon.tech)
2. Create a new project and database
3. Copy your connection string from the Neon dashboard
4. Add it to your `.env.local` file:

```env
DATABASE_TYPE=neon
DATABASE_URL=postgresql://user:password@ep-xxx-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
```

### MySQL Setup

1. Set up a MySQL database (local or cloud provider)
2. Create your connection string in the format:
   - `mysql://user:password@host:port/database`
   - Or `mysql2://user:password@host:port/database`
3. Add it to your `.env.local` file:

```env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://user:password@localhost:3306/dbname
```

For cloud MySQL providers (like PlanetScale, AWS RDS, etc.):
```env
DATABASE_URL=mysql://user:password@host.region.rds.amazonaws.com:3306/dbname?ssl=true
```

## Database Initialization

The application will automatically create the required tables when you first use the database. You can also manually initialize the database by:

1. **Via API**: Make a POST request to `/api/db/init`
2. **Via Admin Dashboard**: Click the "Initialize DB" button in the admin dashboard if you see a connection error

## Required Tables

The application creates the following tables:

### `users_sync`
- `id` (Primary Key)
- `email` (Unique)
- `name`
- `raw_json` (JSON/JSONB)
- `created_at`
- `updated_at`

### `blog_posts`
- `id` (Primary Key)
- `title`
- `content` (TEXT)
- `category`
- `status` (Published/Draft)
- `image`
- `author`
- `views` (Integer)
- `created_at`
- `updated_at`

## Features

- ✅ Automatic database type detection
- ✅ Support for both PostgreSQL (Neon) and MySQL
- ✅ Automatic table creation
- ✅ Connection pooling for MySQL
- ✅ Serverless-friendly for Neon
- ✅ Error handling and connection status monitoring

## Troubleshooting

### Connection Issues

1. **Check your connection string format**
   - Neon: Must start with `postgresql://`
   - MySQL: Must start with `mysql://` or `mysql2://`

2. **Verify credentials**
   - Ensure username, password, host, and database name are correct

3. **Check network access**
   - For cloud databases, ensure your IP is whitelisted (if required)
   - For Neon, SSL is required by default

4. **Initialize the database**
   - Use the admin dashboard or API endpoint to create tables

### Common Errors

- **"Database connection not available"**: Check your `DATABASE_URL` environment variable
- **"Table doesn't exist"**: Initialize the database using `/api/db/init`
- **"Connection timeout"**: Check network connectivity and firewall settings

## API Endpoints

- `GET /api/users` - Fetch all users
- `POST /api/users` - Create a new user
- `PUT /api/users` - Update a user
- `DELETE /api/users?id=...` - Delete a user
- `GET /api/posts` - Fetch all blog posts
- `POST /api/posts` - Create a new blog post
- `PUT /api/posts` - Update a blog post
- `DELETE /api/posts?id=...` - Delete a blog post
- `POST /api/db/init` - Initialize database tables

