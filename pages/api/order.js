import { neon } from "@neondatabase/serverless";
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const sql = neon(process.env.DATABASE_URL);
  const { name, phone, items, total } = req.body;
  await sql`CREATE TABLE IF NOT EXISTS orders (id SERIAL PRIMARY KEY, name TEXT, phone TEXT, items JSONB, total INT, created_at TIMESTAMP DEFAULT NOW())`;
  await sql`INSERT INTO orders (name, phone, items, total) VALUES (${name}, ${phone}, ${JSON.stringify(items)}, ${total})`;
  return res.status(200).json({ ok: true });
}
