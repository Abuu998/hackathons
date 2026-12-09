import { db } from "@server/db";
import { hackathons, participants } from "@server/db/schema";
import type { CreateHackathon, UpdateHackathon } from "@server/validations";
import { eq } from "drizzle-orm";

async function findAll({
	limit = 10,
	offset = 0,
}: {
	limit?: number;
	offset?: number;
}) {
	const hackathons = await db.query.hackathons.findMany({
		orderBy: {
			createdAt: "desc",
		},
		limit,
		offset,
	});
	return hackathons;
}

async function findById(id: string) {
	const hackathon = await db.query.hackathons.findFirst({
		where: { id },
	});
	return hackathon;
}

async function create(userId: string, data: CreateHackathon) {
	const newHackathon = await db.transaction(async (tx) => {
		const [hackathon] = await tx
			.insert(hackathons)
			.values({
				...data,
				ownerId: userId,
			})
			.returning();

		await tx.insert(participants).values({
			userId,
			hackathonId: hackathon.id,
			role: "ADMIN",
		});

		return hackathon;
	});
	return newHackathon;
}

async function update(hackathonId: string, data: UpdateHackathon) {
	const [hackathon] = await db
		.update(hackathons)
		.set(data)
		.where(eq(hackathons.id, hackathonId))
		.returning();
	return hackathon;
}

async function deleteHackathon(hackathonId: string) {
	await db.delete(hackathons).where(eq(hackathons.id, hackathonId));
}

export const hackathonService = {
	findAll,
	findById,
	create,
	update,
	delete: deleteHackathon,
};
