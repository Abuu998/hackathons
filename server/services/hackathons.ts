import { db } from "@server/db";

async function findAll() {
	const hackathons = await db.query.hackathons.findMany({
		orderBy: {
			createdAt: "desc",
		},
	});
	return hackathons;
}

export const hackathonService = {
	findAll,
};
