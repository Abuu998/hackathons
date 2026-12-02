import { z } from "zod";

const envSchema = z.object({
	DATABASE_URL: z.string().min(1),
	BETTER_AUTH_SECRET: z.string().min(1),
	BETTER_AUTH_URL: z.string().min(1),
	FRONTEND_URL: z.string().min(1),
	// ALLOWED_ORIGINS: z
	// 	.string()
	// 	.min(1)
	// 	.transform((v) => v.split(",")),
});

export const env = envSchema.parse(process.env);
export type Env = z.infer<typeof envSchema>;
