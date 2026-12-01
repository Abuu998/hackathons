import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "@server/lib/env";
import { relations } from "./relations";
import { Pool } from "pg";

const pool = new Pool({
	connectionString: env.DATABASE_URL,
});

export const db = drizzle({
	relations,
	client: pool,
});
