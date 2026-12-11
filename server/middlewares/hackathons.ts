import { sValidator } from "@hono/standard-validator";
import {
	createHackathonSchema,
	hackathonFilterQuerySchema,
} from "@server/validations";

export const createHackathonValidator = sValidator(
	"json",
	createHackathonSchema,
);

export const hackathonQueryValidator = sValidator(
	"query",
	hackathonFilterQuerySchema,
);
