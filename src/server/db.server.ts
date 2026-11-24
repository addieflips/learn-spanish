// One shared database connection per server process. getDatabase() builds a
// new connection pool on every call, so calling it per query opened a fresh
// pool (and fresh connections) for every request.
import { getConnectionString, getDatabase, type DatabaseConnection } from "@netlify/database";

let cached: { url: string; db: DatabaseConnection } | null = null;

export function db(): DatabaseConnection {
  const url = getConnectionString();
  if (!cached || cached.url !== url) cached = { url, db: getDatabase() };
  return cached.db;
}

/** Close the shared pool (used by tests so the process can exit). */
export async function closeDatabase() {
  if (!cached) return;
  const { pool } = cached.db;
  cached = null;
  await pool.end();
}
