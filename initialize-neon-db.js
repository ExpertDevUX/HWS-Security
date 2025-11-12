// Initialize Neon Database Tables
const { neon } = require('@neondatabase/serverless');

const DATABASE_URL = process.env.DATABASE_URL || 
  'postgresql://neondb_owner:npg_dwnizqS3cNj6@ep-frosty-river-ad97tq70-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

async function initializeDatabase() {
  try {
    console.log('🔌 Connecting to Neon database...');
    const sql = neon(DATABASE_URL);
    
    console.log('📋 Creating tables...\n');
    
    // Create users_sync table
    console.log('Creating users_sync table...');
    await sql`
      CREATE TABLE IF NOT EXISTS users_sync (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        raw_json JSONB,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `;
    console.log('✅ users_sync table created');
    
    // Create blog_posts table
    console.log('Creating blog_posts table...');
    await sql`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        category TEXT,
        status TEXT CHECK (status IN ('Published', 'Draft')) DEFAULT 'Draft',
        image TEXT,
        author TEXT,
        views INTEGER DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `;
    console.log('✅ blog_posts table created');
    
    // Create indexes
    console.log('\n📊 Creating indexes...');
    await sql`CREATE INDEX IF NOT EXISTS idx_users_email ON users_sync(email)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_users_created_at ON users_sync(created_at)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_status ON blog_posts(status)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_category ON blog_posts(category)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_created_at ON blog_posts(created_at)`;
    console.log('✅ Indexes created');
    
    // Verify tables
    const tables = await sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `;
    
    console.log('\n📋 Database initialized successfully!');
    console.log('Tables created:');
    tables.forEach(t => console.log(`   ✅ ${t.table_name}`));
    
    console.log('\n🎉 Your Neon database is ready to use!');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error initializing database:', error.message);
    if (error.message.includes('already exists')) {
      console.log('ℹ️  Some tables may already exist. This is normal.');
    }
    process.exit(1);
  }
}

initializeDatabase();

