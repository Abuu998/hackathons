import { defineConfig } from "drizzle-kit";
import { env } from "@server/lib/env";

export default defineConfig({
	out: "./drizzle",
	schema: "./server/db/schema.ts",
	dialect: "postgresql",
	dbCredentials: {
		url: env.DATABASE_URL,
	},
});
