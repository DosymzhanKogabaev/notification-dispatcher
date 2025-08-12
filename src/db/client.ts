import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

const databaseUrl =
  process.env.DATABASE_URL ||
  'postgresql://postgres:postgres@localhost:5432/notifications';

const pool = new Pool({ connectionString: databaseUrl });

export const db = drizzle(pool);

export type DrizzleDb = typeof db;
