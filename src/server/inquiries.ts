import { Pool } from "pg";
import { mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { z } from "zod";

export const inquiry = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
    stage: z.enum(["Idea", "Ready to build", "Existing product"]),
    budget: z.enum(["Under ₹50k", "₹50k–₹2L", "Above ₹2L", "To discuss"]),
    message: z.string().trim().min(10).max(3000),
    consent: z.literal("on"),
    website: z.literal("").optional(),
  })
  .strict();
type Contact = z.infer<typeof inquiry>;
const schema = `CREATE TABLE IF NOT EXISTS inquiries (
 id TEXT PRIMARY KEY, created_at BIGINT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL,
 stage TEXT NOT NULL, budget TEXT NOT NULL, message TEXT NOT NULL, consent INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS inquiries_email_time ON inquiries(email, created_at);`;
let pool: Pool | undefined;
let initialized: Promise<unknown> | undefined;
export async function save(data: Contact) {
  const now = Date.now(),
    since = now - 3600000;
  const values = [
    randomUUID(),
    now,
    data.name,
    data.email,
    data.stage,
    data.budget,
    data.message,
    1,
  ];
  if (process.env.DATABASE_URL) {
    pool ??= new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 15000,
    });
    initialized ??= pool.query(schema).catch((err) => {
      initialized = undefined;
      throw err;
    });
    await initialized;
    const db = await pool.connect();
    try {
      await db.query("BEGIN");
      await db.query("SELECT pg_advisory_xact_lock(hashtext($1))", [
        data.email,
      ]);
      const result = await db.query(
        "SELECT count(*) AS n FROM inquiries WHERE email=$1 AND created_at>$2",
        [data.email, since],
      );
      const accepted = Number(result.rows[0].n) < 5;
      if (accepted)
        await db.query(
          "INSERT INTO inquiries (id,created_at,name,email,stage,budget,message,consent) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",
          values,
        );
      await db.query("COMMIT");
      return accepted;
    } catch (error) {
      await db.query("ROLLBACK");
      throw error;
    } finally {
      db.release();
    }
  }
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME)
    throw new Error("Missing persistent database");
  const { DatabaseSync } = await import("node:sqlite");
  mkdirSync("data", { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(
    process.env.INQUIRY_TEST === "1"
      ? "data/test.sqlite"
      : "data/inquiries.sqlite",
  );
  try {
    db.exec("PRAGMA busy_timeout=4000;" + schema + "BEGIN IMMEDIATE;");
    const count = db
      .prepare(
        "SELECT count(*) AS n FROM inquiries WHERE email=? AND created_at>?",
      )
      .get(data.email, since);
    const accepted = Number(count?.n) < 5;
    if (accepted)
      db.prepare(
        "INSERT INTO inquiries (id,created_at,name,email,stage,budget,message,consent) VALUES (?,?,?,?,?,?,?,?)",
      ).run(...values);
    db.exec("COMMIT");
    return accepted;
  } finally {
    db.close();
  }
}
