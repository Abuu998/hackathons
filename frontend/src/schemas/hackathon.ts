import { z } from "zod";

// const nullableText = z
// 	.union([z.string().trim(), z.undefined()])
// 	.optional()
// 	.transform((value) => value || undefined);

const dateString = z
	.string()
	.trim()
	.min(1, { error: "A date is required" })
	.refine((value) => !Number.isNaN(Date.parse(value)), {
		error: "Enter a valid date",
	});

// const nullableDateString = z
// 	.union([dateString, z.string().trim().length(0), z.undefined()])
// 	.optional()
// 	.transform((value) => value || null);

// const nullableUrl = z
// 	.union([z.string().trim(), z.null()])
// 	.optional()
// 	.transform((value) => value || null)
// 	.pipe(z.url().nullable());

export const createHackathonSchema = z
	.object({
		name: z.string().trim().min(1, { error: "Name is required" }),
		slug: z.string().trim().min(1, { error: "Slug is required" }),
		description: z.string().optional(),
		location: z.string().optional(),
		isOnline: z.boolean(),
		startDate: dateString,
		endDate: dateString,
		registrationStartDate: z.date().optional(),
		registrationEndDate: z.date().optional(),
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
			hackathon.registrationEndDate < hackathon.registrationStartDate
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
