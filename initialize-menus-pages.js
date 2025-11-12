// Initialize Menus and Pages Tables in Neon Database
const { neon } = require('@neondatabase/serverless');

const DATABASE_URL = process.env.DATABASE_URL || 
  'postgresql://neondb_owner:npg_dwnizqS3cNj6@ep-frosty-river-ad97tq70-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

async function initializeTables() {
  try {
    console.log('🔌 Connecting to Neon database...');
    const sql = neon(DATABASE_URL);
    
    console.log('📋 Creating menus and pages tables...\n');
    
    // Create menus table
    console.log('Creating menus table...');
    await sql`
      CREATE TABLE IF NOT EXISTS menus (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        location TEXT NOT NULL CHECK (location IN ('header', 'footer', 'top')),
        items JSONB NOT NULL DEFAULT '[]'::jsonb,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `;
    console.log('✅ menus table created');
    
    // Create pages table
    console.log('Creating pages table...');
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
    `;
    console.log('✅ pages table created');
    
    // Create indexes
    console.log('\n📊 Creating indexes...');
    await sql`CREATE INDEX IF NOT EXISTS idx_menus_location ON menus(location)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_pages_slug ON pages(slug)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_pages_published ON pages(is_published)`;
    console.log('✅ Indexes created');
    
    // Insert default menus if they don't exist
    console.log('\n📝 Creating default menus...');
    const existingMenus = await sql`SELECT id FROM menus WHERE location IN ('header', 'footer', 'top')`;
    
    if (existingMenus.length === 0) {
      await sql`
        INSERT INTO menus (id, name, location, items)
        VALUES 
          (gen_random_uuid()::text, 'Main Navigation', 'header', '[]'::jsonb),
          (gen_random_uuid()::text, 'Footer Links', 'footer', '[]'::jsonb),
          (gen_random_uuid()::text, 'Top Menu', 'top', '[]'::jsonb)
      `;
      console.log('✅ Default menus created');
    } else {
      console.log('ℹ️  Menus already exist, skipping default creation');
    }
    
    // Verify tables
    const tables = await sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      AND table_name IN ('menus', 'pages')
      ORDER BY table_name
    `;
    
    console.log('\n📋 Database initialized successfully!');
    console.log('Tables:');
    tables.forEach(t => console.log(`   ✅ ${t.table_name}`));
    
    console.log('\n🎉 Menus and Pages system is ready!');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error initializing database:', error.message);
    process.exit(1);
  }
}

initializeTables();

