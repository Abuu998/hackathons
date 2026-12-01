import { z } from "zod";

export const hackathonSchema = z.object({
	name: z.string().min(1, { error: "Name must not be empty" }),
	slug: z.string().min(1, { error: "Slug must not be empty" }),
	description: z.string().optional(),
	location: z.string().optional(),
	isOnline: z.boolean(),
	startDate: z.date(),
});
