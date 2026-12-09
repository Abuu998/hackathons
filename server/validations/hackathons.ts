import { z } from "zod";
import { hackathons } from "@server/db/schema";
import {
	createInsertSchema,
	createSelectSchema,
	createUpdateSchema,
} from "drizzle-orm/zod";

const dateString = z
	.string()
	.trim()
	.min(1, { error: "A date is required" })
	.refine((value) => !Number.isNaN(Date.parse(value)), {
		error: "Enter a valid date",
	});

const hackackathonSchema = z
	.object({
		name: z.string().trim().min(1, { error: "Name is required" }),
		slug: z.string().trim().min(1, { error: "Slug is required" }),
		description: z.string().optional(),
		location: z.string().optional(),
		isOnline: z.boolean(),
		startDate: dateString,
		endDate: dateString,
		registrationStartDate: dateString.optional(),
		registrationEndDate: dateString.optional(),
	})
	.superRefine((hackathon, context) => {
		if (Date.parse(hackathon.endDate) < Date.parse(hackathon.startDate)) {
			context.addIssue({
				code: "custom",
				path: ["endDate"],
				message: "End date must be on or after the start date",
			});
		}

		if (
			hackathon.registrationStartDate &&
			hackathon.registrationEndDate &&
			Date.parse(hackathon.registrationEndDate) <
				Date.parse(hackathon.registrationStartDate)
		) {
			context.addIssue({
				code: "custom",
				path: ["registrationEndDate"],
				message:
					"Registration end date must be on or after the start date",
			});
		}
	});

export const hackathonFilterQuerySchema = z.object({
	limit: z
		.string()
		.default("10")
		.transform((value) => parseInt(value, 10)),
	offset: z
		.string()
		.default("0")
		.transform((value) => parseInt(value, 10)),
});

export const createHackathonSchema = createInsertSchema(hackathons, {
	...hackackathonSchema.shape,
});
export const selectHackathonSchema = createSelectSchema(hackathons);
export const updateHackathonSchema = createUpdateSchema(hackathons);

export type CreateHackathon = z.input<typeof createHackathonSchema>;
export type UpdateHackathon = z.input<typeof updateHackathonSchema>;
export type Hackathon = z.infer<typeof selectHackathonSchema>;
