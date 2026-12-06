import { sValidator } from "@hono/standard-validator";
import { createHackathonSchema } from "@server/validations";

export const createHackathonValidator = sValidator(
	"json",
	createHackathonSchema,
);
