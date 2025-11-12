// Test Neon Database Connection
const { neon } = require('@neondatabase/serverless');

const DATABASE_URL = 'postgresql://neondb_owner:npg_dwnizqS3cNj6@ep-frosty-river-ad97tq70-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

async function testConnection() {
  try {
    console.log('🔌 Testing Neon database connection...');
    const sql = neon(DATABASE_URL);
    
    // Test simple query
    const result = await sql`SELECT 1 as test, NOW() as current_time`;
    console.log('✅ Connection successful!');
    console.log('📊 Test result:', result);
    
    // Check if tables exist
    const tables = await sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `;
    
    console.log('\n📋 Existing tables:');
    if (tables.length === 0) {
      console.log('   No tables found. Database needs initialization.');
    } else {
      tables.forEach(t => console.log(`   - ${t.table_name}`));
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();

