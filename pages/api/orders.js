import { neon } from "@neondatabase/serverless";
export default async function handler(req, res) {
  if (req.query.key !== process.env.ADMIN_KEY) return res.status(401).json({ error: "unauthorized" });
  const sql = neon(process.env.DATABASE_URL);
  const rows = await sql`SELECT * FROM orders ORDER BY id DESC LIMIT 100`;
  return res.status(200).json(rows);
}
