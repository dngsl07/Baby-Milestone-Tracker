import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// SAFE DB CONNECTION:
// Since we are likely running in "Local State" mode with MemStorage,
// we don't want to crash if DATABASE_URL is missing.
export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL || "postgres://dummy:dummy@localhost:5432/dummy" 
});

// We only initialize drizzle if we have a real connection, otherwise it might throw on queries.
// But for MemStorage usage, we won't strictly use 'db' export.
export const db = drizzle(pool, { schema });
