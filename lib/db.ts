import { neon } from "@neondatabase/serverless"
import mysql from "mysql2/promise"

// Database type detection
type DatabaseType = "neon" | "mysql" | "auto"

// Get database type from environment
function getDatabaseType(): DatabaseType {
  const dbType = process.env.DATABASE_TYPE?.toLowerCase() || "auto"
  if (dbType === "neon" || dbType === "mysql") {
    return dbType as DatabaseType
  }
  // Auto-detect based on connection string
  const dbUrl = process.env.DATABASE_URL || ""
  if (dbUrl.includes("mysql") || dbUrl.includes("mariadb")) {
    return "mysql"
  }
  return "neon"
}

// Neon (PostgreSQL) connection
let neonSql: ReturnType<typeof neon> | null = null
export function getNeonConnection() {
  if (!neonSql) {
    const dbUrl = process.env.DATABASE_URL
    if (!dbUrl) {
      console.warn("DATABASE_URL not found in environment variables")
      return null
    }
    try {
      neonSql = neon(dbUrl)
    } catch (error: any) {
      console.error("Failed to initialize Neon connection:", error?.message || error)
      return null
    }
  }
  return neonSql
}

// MySQL connection pool
let mysqlPool: mysql.Pool | null = null
function getMysqlConnection() {
  if (!mysqlPool && process.env.DATABASE_URL) {
    try {
      // Handle both mysql:// and mysql2:// URLs
      let connectionString = process.env.DATABASE_URL
      if (connectionString.startsWith("mysql2://")) {
        connectionString = connectionString.replace("mysql2://", "mysql://")
      }
      
      const url = new URL(connectionString)
      const database = url.pathname.slice(1) // Remove leading /
      
      mysqlPool = mysql.createPool({
        host: url.hostname,
        port: parseInt(url.port) || 3306,
        user: decodeURIComponent(url.username),
        password: decodeURIComponent(url.password),
        database: database || undefined,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        ssl: url.searchParams.get("ssl") === "true" ? {} : undefined,
      })
    } catch (error) {
      console.error("Failed to initialize MySQL connection:", error)
      // Try alternative parsing for non-standard URLs
      try {
        const match = process.env.DATABASE_URL.match(/mysql:\/\/([^:]+):([^@]+)@([^:]+):?(\d+)?\/(.+)/)
        if (match) {
          mysqlPool = mysql.createPool({
            host: match[3],
            port: parseInt(match[4]) || 3306,
            user: match[1],
            password: match[2],
            database: match[5],
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
          })
        }
      } catch (fallbackError) {
        console.error("Failed to parse MySQL connection string:", fallbackError)
      }
    }
  }
  return mysqlPool
}

// Database abstraction layer
const dbType = getDatabaseType()

// Helper to execute Neon queries with template literals
async function executeNeonQuery<T = any>(strings: TemplateStringsArray, ...values: any[]): Promise<T[]> {
  const sql = getNeonConnection()
  if (!sql) {
    throw new Error("Neon connection not available. Check DATABASE_URL environment variable.")
  }
  return (await sql(strings, ...values)) as T[]
}

// Helper to execute MySQL queries
async function executeMysqlQuery<T = any>(query: string, params: any[] = []): Promise<T[]> {
  const pool = getMysqlConnection()
  if (!pool) {
    throw new Error("MySQL connection not available. Check DATABASE_URL environment variable.")
  }
  
  // Convert PostgreSQL-style $1, $2 to MySQL-style ?
  let mysqlQuery = query
  const mysqlParams: any[] = []
  let paramIndex = 1
  mysqlQuery = mysqlQuery.replace(/\$(\d+)/g, () => {
    mysqlParams.push(params[paramIndex - 1])
    paramIndex++
    return "?"
  })
  
  // Convert PostgreSQL functions to MySQL equivalents
  mysqlQuery = mysqlQuery.replace(/gen_random_uuid\(\)::text/gi, "UUID()")
  mysqlQuery = mysqlQuery.replace(/NOW\(\)/gi, "NOW()")
  mysqlQuery = mysqlQuery.replace(/COALESCE\(/gi, "COALESCE(")
  mysqlQuery = mysqlQuery.replace(/RETURNING \*/gi, "")
  
  const [rows] = await pool.execute(mysqlQuery, mysqlParams.length > 0 ? mysqlParams : params)
  return rows as T[]
}

// User operations
export async function getUsers() {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    return executeMysqlQuery("SELECT * FROM users_sync ORDER BY created_at DESC")
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    return sql`SELECT * FROM users_sync ORDER BY created_at DESC`
  }
}

export async function getUserById(id: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const result = await executeMysqlQuery("SELECT * FROM users_sync WHERE id = ?", [id])
    return result[0]
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`SELECT * FROM users_sync WHERE id = ${id}`
    return result[0]
  }
}

export async function getUserByEmail(email: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const result = await executeMysqlQuery("SELECT * FROM users_sync WHERE email = ?", [email])
    return result[0]
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`SELECT * FROM users_sync WHERE email = ${email}`
  return result[0]
  }
}

export async function createUser(userData: {
  email: string
  name: string
  raw_json?: Record<string, any>
}) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const query = `
      INSERT INTO users_sync (id, email, name, raw_json, created_at, updated_at)
      VALUES (UUID(), ?, ?, ?, NOW(), NOW())
    `
    await executeMysqlQuery(query, [
      userData.email,
      userData.name,
      userData.raw_json ? JSON.stringify(userData.raw_json) : null,
    ])
    // For MySQL, we need to fetch the inserted record
    const pool = getMysqlConnection()
    if (pool) {
      const [rows] = await pool.execute(
        "SELECT * FROM users_sync WHERE email = ? ORDER BY created_at DESC LIMIT 1",
        [userData.email]
      )
      return (rows as any[])[0]
    }
    return null
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const rawJson = userData.raw_json ? JSON.stringify(userData.raw_json) : null
  const result = await sql`
    INSERT INTO users_sync (id, email, name, raw_json, created_at, updated_at)
      VALUES (gen_random_uuid()::text, ${userData.email}, ${userData.name}, ${rawJson}::jsonb, NOW(), NOW())
    RETURNING *
  `
  return result[0]
  }
}

export async function updateUser(
  id: string,
  userData: Partial<{
    email: string
    name: string
    raw_json: Record<string, any>
  }>,
) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const updates: string[] = []
    const params: any[] = []
    
    if (userData.email !== undefined) {
      updates.push("email = ?")
      params.push(userData.email)
    }
    if (userData.name !== undefined) {
      updates.push("name = ?")
      params.push(userData.name)
    }
    if (userData.raw_json !== undefined) {
      updates.push("raw_json = ?")
      params.push(JSON.stringify(userData.raw_json))
    }
    updates.push("updated_at = NOW()")
    params.push(id)
    
    const query = `UPDATE users_sync SET ${updates.join(", ")} WHERE id = ?`
    await executeMysqlQuery(query, params)
    
    // Fetch updated record
    const pool = getMysqlConnection()
    if (pool) {
      const [rows] = await pool.execute("SELECT * FROM users_sync WHERE id = ?", [id])
      return (rows as any[])[0]
    }
    return null
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const rawJson = userData.raw_json ? JSON.stringify(userData.raw_json) : null
    
    // Build dynamic update query for Neon
    const updates: string[] = []
    const values: any[] = []
    let paramIndex = 1
    
    if (userData.email !== undefined) {
      updates.push(`email = $${paramIndex}`)
      values.push(userData.email)
      paramIndex++
    }
    if (userData.name !== undefined) {
      updates.push(`name = $${paramIndex}`)
      values.push(userData.name)
      paramIndex++
    }
    if (userData.raw_json !== undefined) {
      updates.push(`raw_json = $${paramIndex}::jsonb`)
      values.push(rawJson)
      paramIndex++
    }
    updates.push("updated_at = NOW()")
    values.push(id)
    
    // For Neon, we need to use template literals or a different approach
    // Since we have dynamic updates, let's use a simpler approach
    const emailVal = userData.email !== undefined ? userData.email : null
    const nameVal = userData.name !== undefined ? userData.name : null
    const jsonVal = userData.raw_json !== undefined ? rawJson : null
    
  const result = await sql`
    UPDATE users_sync 
    SET 
        email = COALESCE(${emailVal}, email),
        name = COALESCE(${nameVal}, name),
        raw_json = COALESCE(${jsonVal}::jsonb, raw_json),
      updated_at = NOW()
      WHERE id = ${id}
    RETURNING *
  `
  return result[0]
  }
}

export async function deleteUser(id: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    await executeMysqlQuery("DELETE FROM users_sync WHERE id = ?", [id])
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    await sql`DELETE FROM users_sync WHERE id = ${id}`
  }
}

// Blog post operations
export async function getBlogPosts() {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    return executeMysqlQuery("SELECT * FROM blog_posts ORDER BY created_at DESC")
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    return sql`SELECT * FROM blog_posts ORDER BY created_at DESC`
  }
}

export async function getBlogPostById(id: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const result = await executeMysqlQuery("SELECT * FROM blog_posts WHERE id = ?", [id])
    return result[0]
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`SELECT * FROM blog_posts WHERE id = ${id}`
    return result[0]
  }
}

export async function getBlogPostBySlug(slug: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const result = await executeMysqlQuery("SELECT * FROM blog_posts WHERE slug = ?", [slug])
    return result[0]
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`SELECT * FROM blog_posts WHERE slug = ${slug}`
    return result[0]
  }
}

export async function getPublishedBlogPosts() {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    return executeMysqlQuery("SELECT * FROM blog_posts WHERE status = 'Published' ORDER BY created_at DESC")
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    return sql`SELECT * FROM blog_posts WHERE status = 'Published' ORDER BY created_at DESC`
  }
}

export async function getLatestBlogPosts(limit: number = 3) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    return executeMysqlQuery("SELECT * FROM blog_posts WHERE status = 'Published' ORDER BY created_at DESC LIMIT ?", [limit])
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    return sql`SELECT * FROM blog_posts WHERE status = 'Published' ORDER BY created_at DESC LIMIT ${limit}`
  }
}

export async function createBlogPost(postData: {
  title: string
  content: string
  category: string
  status: "Published" | "Draft"
  image?: string
  author: string
  slug?: string
  meta_description?: string
  meta_keywords?: string
}) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const query = `
      INSERT INTO blog_posts (id, title, slug, content, category, status, image, author, views, meta_description, meta_keywords, created_at, updated_at)
      VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, NOW(), NOW())
    `
    await executeMysqlQuery(query, [
      postData.title,
      postData.slug || null,
      postData.content,
      postData.category,
      postData.status,
      postData.image || null,
      postData.author,
      postData.meta_description || null,
      postData.meta_keywords || null,
    ])
    // Fetch the created post
    const pool = getMysqlConnection()
    if (pool) {
      const [rows] = await pool.execute(
        "SELECT * FROM blog_posts WHERE title = ? ORDER BY created_at DESC LIMIT 1",
        [postData.title]
      )
      return (rows as any[])[0]
    }
    return null
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const generateSlug = (title: string) => {
      return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }

    // Try with all columns first, fallback to basic columns if some don't exist
    try {
      const result = await sql`
        INSERT INTO blog_posts (id, title, slug, content, category, status, image, author, views, meta_description, meta_keywords, created_at, updated_at)
        VALUES (
          gen_random_uuid()::text, 
          ${postData.title}, 
          ${postData.slug || generateSlug(postData.title)}, 
          ${postData.content}, 
          ${postData.category}, 
          ${postData.status}, 
          ${postData.image || null}, 
          ${postData.author}, 
          0, 
          ${postData.meta_description || null},
          ${postData.meta_keywords || null},
          NOW(), 
          NOW()
        )
        RETURNING *
      `
      return result[0]
    } catch (error: any) {
      // Fallback to basic insert with only required fields
      console.log('Full insert failed, trying basic insert:', error.message)
      const result = await sql`
        INSERT INTO blog_posts (id, title, content, category, status, author, created_at, updated_at)
        VALUES (
          gen_random_uuid()::text, 
          ${postData.title}, 
          ${postData.content}, 
          ${postData.category}, 
          ${postData.status}, 
          ${postData.author}, 
          NOW(), 
          NOW()
        )
        RETURNING *
      `
      return result[0]
    }
  }
}

export async function updateBlogPost(
  id: string,
  postData: Partial<{
    title: string
    slug: string
    content: string
    category: string
    status: "Published" | "Draft"
    image: string
    views: number
    meta_description: string
    meta_keywords: string
  }>,
) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const updates: string[] = []
    const params: any[] = []
    
    if (postData.title !== undefined) {
      updates.push("title = ?")
      params.push(postData.title)
    }
    if (postData.slug !== undefined) {
      updates.push("slug = ?")
      params.push(postData.slug)
    }
    if (postData.content !== undefined) {
      updates.push("content = ?")
      params.push(postData.content)
    }
    if (postData.category !== undefined) {
      updates.push("category = ?")
      params.push(postData.category)
    }
    if (postData.status !== undefined) {
      updates.push("status = ?")
      params.push(postData.status)
    }
    if (postData.image !== undefined) {
      updates.push("image = ?")
      params.push(postData.image)
    }
    if (postData.views !== undefined) {
      updates.push("views = ?")
      params.push(postData.views)
    }
    if (postData.meta_description !== undefined) {
      updates.push("meta_description = ?")
      params.push(postData.meta_description)
    }
    if (postData.meta_keywords !== undefined) {
      updates.push("meta_keywords = ?")
      params.push(postData.meta_keywords)
    }
    updates.push("updated_at = NOW()")
    params.push(id)
    
    const query = `UPDATE blog_posts SET ${updates.join(", ")} WHERE id = ?`
    await executeMysqlQuery(query, params)
    
    // Fetch updated record
    const pool = getMysqlConnection()
    if (pool) {
      const [rows] = await pool.execute("SELECT * FROM blog_posts WHERE id = ?", [id])
      return (rows as any[])[0]
    }
    return null
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`
      UPDATE blog_posts 
      SET 
        title = COALESCE(${postData.title || null}, title),
        slug = COALESCE(${postData.slug || null}, slug),
        content = COALESCE(${postData.content || null}, content),
        category = COALESCE(${postData.category || null}, category),
        status = COALESCE(${postData.status || null}, status),
        image = COALESCE(${postData.image || null}, image),
        views = COALESCE(${postData.views || null}, views),
        meta_description = COALESCE(${postData.meta_description || null}, meta_description),
        meta_keywords = COALESCE(${postData.meta_keywords || null}, meta_keywords),
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `
    return result[0]
  }
}

export async function deleteBlogPost(id: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    await executeMysqlQuery("DELETE FROM blog_posts WHERE id = ?", [id])
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    await sql`DELETE FROM blog_posts WHERE id = ${id}`
  }
}

// Category operations
export async function getCategories() {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    return executeMysqlQuery("SELECT DISTINCT category FROM blog_posts WHERE category IS NOT NULL AND category != '' ORDER BY category")
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    return sql`SELECT DISTINCT category FROM blog_posts WHERE category IS NOT NULL AND category != '' ORDER BY category`
  }
}

export async function getPostsByCategory(category: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    return executeMysqlQuery("SELECT * FROM blog_posts WHERE category = ? AND status = 'Published' ORDER BY created_at DESC", [category])
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    return sql`SELECT * FROM blog_posts WHERE category = ${category} AND status = 'Published' ORDER BY created_at DESC`
  }
}

// Database initialization helper
export async function initializeDatabase() {
  if (dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")) {
    const pool = getMysqlConnection()
    if (!pool) return
    
    // Create users_sync table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS users_sync (
        id VARCHAR(36) PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        raw_json JSON,
        created_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL,
        INDEX idx_email (email),
        INDEX idx_created_at (created_at)
      )
    `)
    
    // Create blog_posts table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id VARCHAR(36) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE,
        content TEXT NOT NULL,
        category VARCHAR(100),
        status ENUM('Published', 'Draft') DEFAULT 'Draft',
        image VARCHAR(500),
        author VARCHAR(255),
        views INT DEFAULT 0,
        meta_description TEXT,
        meta_keywords TEXT,
        created_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL,
        INDEX idx_status (status),
        INDEX idx_category (category),
        INDEX idx_slug (slug),
        INDEX idx_created_at (created_at)
      )
    `)
    
    // Add columns if they don't exist (for existing tables)
    try {
      await pool.execute(`ALTER TABLE blog_posts ADD COLUMN slug VARCHAR(255) UNIQUE`)
    } catch (e: any) {
      if (!e.message.includes('Duplicate column name')) {
        console.log('Slug column may already exist')
      }
    }
    try {
      await pool.execute(`ALTER TABLE blog_posts ADD COLUMN meta_description TEXT`)
    } catch (e: any) {
      if (!e.message.includes('Duplicate column name')) {
        console.log('Meta description column may already exist')
      }
    }
    try {
      await pool.execute(`ALTER TABLE blog_posts ADD COLUMN meta_keywords TEXT`)
    } catch (e: any) {
      if (!e.message.includes('Duplicate column name')) {
        console.log('Meta keywords column may already exist')
      }
    }
  } else {
    const sql = getNeonConnection()
    if (!sql) return
    
    // Create users_sync table
    await sql`
      CREATE TABLE IF NOT EXISTS users_sync (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        raw_json JSONB,
        created_at TIMESTAMP NOT NULL,
        updated_at TIMESTAMP NOT NULL
      )
    `
    
    // Create blog_posts table
    await sql`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        slug TEXT UNIQUE,
        content TEXT NOT NULL,
        category TEXT,
        status TEXT CHECK (status IN ('Published', 'Draft')) DEFAULT 'Draft',
        image TEXT,
        author TEXT,
        views INTEGER DEFAULT 0,
        meta_description TEXT,
        meta_keywords TEXT,
        created_at TIMESTAMP NOT NULL,
        updated_at TIMESTAMP NOT NULL
      )
    `
    
    // Create menus table
    await sql`
      CREATE TABLE IF NOT EXISTS menus (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        location TEXT NOT NULL CHECK (location IN ('header', 'footer', 'top')),
        items JSONB NOT NULL DEFAULT '[]'::jsonb,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `
    
    // Create pages table
  await sql`
      CREATE TABLE IF NOT EXISTS pages (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        content TEXT NOT NULL,
        meta_description TEXT,
        meta_keywords TEXT,
        is_published BOOLEAN DEFAULT false,
        template TEXT DEFAULT 'default',
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `
    
    // Create indexes
    await sql`CREATE INDEX IF NOT EXISTS idx_menus_location ON menus(location)`
    await sql`CREATE INDEX IF NOT EXISTS idx_pages_slug ON pages(slug)`
    await sql`CREATE INDEX IF NOT EXISTS idx_pages_published ON pages(is_published)`
  }
}

// Menu operations
export async function getMenus() {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    return executeMysqlQuery("SELECT * FROM menus ORDER BY location, name")
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    return sql`SELECT * FROM menus ORDER BY location, name`
  }
}

export async function getMenuByLocation(location: "header" | "footer" | "top") {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const result = await executeMysqlQuery("SELECT * FROM menus WHERE location = ? LIMIT 1", [location])
    return result[0]
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`SELECT * FROM menus WHERE location = ${location} LIMIT 1`
    return result[0]
  }
}

export async function getMenuById(id: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const result = await executeMysqlQuery("SELECT * FROM menus WHERE id = ?", [id])
    return result[0]
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`SELECT * FROM menus WHERE id = ${id}`
    return result[0]
  }
}

export async function createMenu(menuData: {
  name: string
  location: "header" | "footer" | "top"
  items?: any[]
}) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const query = `
      INSERT INTO menus (id, name, location, items, created_at, updated_at)
      VALUES (UUID(), ?, ?, ?, NOW(), NOW())
    `
    await executeMysqlQuery(query, [
      menuData.name,
      menuData.location,
      JSON.stringify(menuData.items || []),
    ])
    const pool = getMysqlConnection()
    if (pool) {
      const [rows] = await pool.execute(
        "SELECT * FROM menus WHERE location = ? ORDER BY created_at DESC LIMIT 1",
        [menuData.location]
      )
      return (rows as any[])[0]
    }
    return null
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const items = menuData.items || []
    const result = await sql`
      INSERT INTO menus (id, name, location, items, created_at, updated_at)
      VALUES (gen_random_uuid()::text, ${menuData.name}, ${menuData.location}, ${JSON.stringify(items)}::jsonb, NOW(), NOW())
      RETURNING *
    `
    return result[0]
  }
}

export async function updateMenu(
  id: string,
  menuData: Partial<{
    name: string
    location: "header" | "footer" | "top"
    items: any[]
  }>,
) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const updates: string[] = []
    const params: any[] = []
    
    if (menuData.name !== undefined) {
      updates.push("name = ?")
      params.push(menuData.name)
    }
    if (menuData.location !== undefined) {
      updates.push("location = ?")
      params.push(menuData.location)
    }
    if (menuData.items !== undefined) {
      updates.push("items = ?")
      params.push(JSON.stringify(menuData.items))
    }
    updates.push("updated_at = NOW()")
    params.push(id)
    
    const query = `UPDATE menus SET ${updates.join(", ")} WHERE id = ?`
    await executeMysqlQuery(query, params)
    
    const pool = getMysqlConnection()
    if (pool) {
      const [rows] = await pool.execute("SELECT * FROM menus WHERE id = ?", [id])
      return (rows as any[])[0]
    }
    return null
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const items = menuData.items !== undefined ? JSON.stringify(menuData.items) : null
    const result = await sql`
      UPDATE menus 
      SET 
        name = COALESCE(${menuData.name || null}, name),
        location = COALESCE(${menuData.location || null}, location),
        items = COALESCE(${items}::jsonb, items),
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `
    return result[0]
  }
}

export async function deleteMenu(id: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    await executeMysqlQuery("DELETE FROM menus WHERE id = ?", [id])
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    await sql`DELETE FROM menus WHERE id = ${id}`
  }
}

// Page operations
export async function getPages() {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    return executeMysqlQuery("SELECT * FROM pages ORDER BY created_at DESC")
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    return sql`SELECT * FROM pages ORDER BY created_at DESC`
  }
}

export async function getPublishedPages() {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    return executeMysqlQuery("SELECT * FROM pages WHERE is_published = true ORDER BY created_at DESC")
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    return sql`SELECT * FROM pages WHERE is_published = true ORDER BY created_at DESC`
  }
}

export async function getPageBySlug(slug: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const result = await executeMysqlQuery("SELECT * FROM pages WHERE slug = ?", [slug])
    return result[0]
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`SELECT * FROM pages WHERE slug = ${slug}`
    return result[0]
  }
}

export async function getPageById(id: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const result = await executeMysqlQuery("SELECT * FROM pages WHERE id = ?", [id])
    return result[0]
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`SELECT * FROM pages WHERE id = ${id}`
    return result[0]
  }
}

export async function createPage(pageData: {
  title: string
  slug: string
  content: string
  meta_description?: string
  meta_keywords?: string
  is_published?: boolean
  template?: string
}) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const query = `
      INSERT INTO pages (id, title, slug, content, meta_description, meta_keywords, is_published, template, created_at, updated_at)
      VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `
    await executeMysqlQuery(query, [
      pageData.title,
      pageData.slug,
      pageData.content,
      pageData.meta_description || null,
      pageData.meta_keywords || null,
      pageData.is_published ? 1 : 0,
      pageData.template || "default",
    ])
    const pool = getMysqlConnection()
    if (pool) {
      const [rows] = await pool.execute(
        "SELECT * FROM pages WHERE slug = ? ORDER BY created_at DESC LIMIT 1",
        [pageData.slug]
      )
      return (rows as any[])[0]
    }
    return null
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`
      INSERT INTO pages (id, title, slug, content, meta_description, meta_keywords, is_published, template, created_at, updated_at)
      VALUES (
        gen_random_uuid()::text,
        ${pageData.title},
        ${pageData.slug},
        ${pageData.content},
        ${pageData.meta_description || null},
        ${pageData.meta_keywords || null},
        ${pageData.is_published || false},
        ${pageData.template || "default"},
        NOW(),
        NOW()
      )
      RETURNING *
    `
    return result[0]
  }
}

export async function updatePage(
  id: string,
  pageData: Partial<{
    title: string
    slug: string
    content: string
    meta_description: string
    meta_keywords: string
    is_published: boolean
    template: string
  }>,
) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    const updates: string[] = []
    const params: any[] = []
    
    if (pageData.title !== undefined) {
      updates.push("title = ?")
      params.push(pageData.title)
    }
    if (pageData.slug !== undefined) {
      updates.push("slug = ?")
      params.push(pageData.slug)
    }
    if (pageData.content !== undefined) {
      updates.push("content = ?")
      params.push(pageData.content)
    }
    if (pageData.meta_description !== undefined) {
      updates.push("meta_description = ?")
      params.push(pageData.meta_description)
    }
    if (pageData.meta_keywords !== undefined) {
      updates.push("meta_keywords = ?")
      params.push(pageData.meta_keywords)
    }
    if (pageData.is_published !== undefined) {
      updates.push("is_published = ?")
      params.push(pageData.is_published ? 1 : 0)
    }
    if (pageData.template !== undefined) {
      updates.push("template = ?")
      params.push(pageData.template)
    }
    updates.push("updated_at = NOW()")
    params.push(id)
    
    const query = `UPDATE pages SET ${updates.join(", ")} WHERE id = ?`
    await executeMysqlQuery(query, params)
    
    const pool = getMysqlConnection()
    if (pool) {
      const [rows] = await pool.execute("SELECT * FROM pages WHERE id = ?", [id])
      return (rows as any[])[0]
    }
    return null
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    const result = await sql`
      UPDATE pages 
      SET 
        title = COALESCE(${pageData.title || null}, title),
        slug = COALESCE(${pageData.slug || null}, slug),
        content = COALESCE(${pageData.content || null}, content),
        meta_description = COALESCE(${pageData.meta_description || null}, meta_description),
        meta_keywords = COALESCE(${pageData.meta_keywords || null}, meta_keywords),
        is_published = COALESCE(${pageData.is_published || null}, is_published),
        template = COALESCE(${pageData.template || null}, template),
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `
    return result[0]
  }
}

export async function deletePage(id: string) {
  const isMysql = dbType === "mysql" || process.env.DATABASE_URL?.includes("mysql")
  if (isMysql) {
    await executeMysqlQuery("DELETE FROM pages WHERE id = ?", [id])
  } else {
    const sql = getNeonConnection()
    if (!sql) throw new Error("Database connection not available")
    await sql`DELETE FROM pages WHERE id = ${id}`
  }
}