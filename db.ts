import postgres from 'postgres';
import 'dotenv/config';

const sql = postgres({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,  
  user: process.env.DB_USER,   // ✅ IMPORTANT
  password: process.env.DB_PASSWORD,
});

async function initDB() {
  try {
    console.log("⏳ Connecting to Database...");
    await sql`
       CREATE TABLE IF NOT EXISTS extraction_requests (
        id SERIAL PRIMARY KEY,
		region TEXT,
        district TEXT,
        office TEXT,
        village TEXT,
        cts_no TEXT,
        status TEXT DEFAULT 'processing',
        pdf_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        payment_id TEXT,
        doc_type TEXT DEFAULT 'PROPERTY CARD'
      )
  
    `;
    console.log("✅ Table extraction_requests created!");
  } catch (err: any) {
    console.error("❌ DB Error:", err.message);
  }
}

initDB();
export default sql;
