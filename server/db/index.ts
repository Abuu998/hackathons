import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "@server/lib/env";
import { relations } from "./relations";
// import { Pool } from "pg";

// const pool = new Pool({
// 	connectionString: env.DATABASE_URL,
// 	ssl: true,
// });

export const db = drizzle({
	connection: {
		connectionString: env.DATABASE_URL,
	},
	relations,
});
