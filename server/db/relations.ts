import { authRelations, hackathonRelations } from "./schema";

export const relations = {
	...authRelations,
	...hackathonRelations,
};
