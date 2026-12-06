import { z } from "zod";

const dateString = z
	.string()
	.trim()
	.min(1, { error: "A date is required" })
	.refine((value) => !Number.isNaN(Date.parse(value)), {
		error: "Enter a valid date",
	});

export const createHackathonSchema = z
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

export type CreateHackathonInput = z.input<typeof createHackathonSchema>;
