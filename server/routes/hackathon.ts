import { sessionMiddleware } from "@server/middlewares";
import { Hono } from "hono";
import { hackathonService } from "@server/services";
import type { Hackathon } from "@server/db/schemas";
import { format } from "date-fns";
import { createHackathonValidator } from "@server/middlewares";
import { StatusCodes } from "http-status-codes";

const app = new Hono();

const data: Hackathon[] = [
	{
		id: "random-id-1",
		name: "How backends are built.",
		slug: "how-backends-are-built",
		description: "random-description",
		isOnline: true,
		startDate: format(new Date(), "yyyy-mm-dd HH:MM:ss"),
		endDate: format(new Date(), "yyyy-mm-dd HH:MM:ss"),
		ownerId: "random-user-id",
		createdAt: new Date(),
		updatedAt: new Date(),
		maxTeamSize: 4,
		bannerUrl: null,
		location: null,
		logoUrl: null,
		registrationEndDate: null,
		registrationStartDate: null,
		website: null,
	},
	{
		id: "random-id-2",
		name: "How backends are built.",
		slug: "this-is-the-way",
		description: "random-description",
		isOnline: false,
		startDate: format(new Date(), "yyyy-mm-dd HH:MM:ss"),
		endDate: format(new Date(), "yyyy-mm-dd HH:MM:ss"),
		ownerId: "random-user-id",
		createdAt: new Date(),
		updatedAt: new Date(),
		maxTeamSize: 5,
		bannerUrl: null,
		location: null,
		logoUrl: null,
		registrationEndDate: format(new Date(), "yyyy-mm-dd HH:MM:ss"),
		registrationStartDate: format(new Date(), "yyyy-mm-dd HH:MM:ss"),
		website: null,
	},
	{
		id: "random-id-3",
		name: "How backends are built.",
		slug: "asjshf-dsfsdf-dgdsgsd-gdgsdg",
		description: "random-description",
		isOnline: true,
		startDate: format(new Date(), "yyyy-mm-dd HH:MM:ss"),
		endDate: format(new Date(), "yyyy-mm-dd HH:MM:ss"),
		ownerId: "random-user-id",
		createdAt: new Date(),
		updatedAt: new Date(),
		maxTeamSize: 4,
		bannerUrl: null,
		location: null,
		logoUrl: null,
		registrationEndDate: null,
		registrationStartDate: null,
		website: null,
	},
];

export const hackathonRoute = app
	.get("/", async (c) => {
		const hackathons = await hackathonService.findAll();
		return c.json(hackathons);
	})
	.post("/", sessionMiddleware, createHackathonValidator, async (c) => {
		const user = c.get("user")!;
		const data = c.req.valid("json");
		const hackathon = await hackathonService.create(user.id, data);
		return c.json(hackathon);
	})
	.get("/:id", async (c) => {
		const { id } = c.req.param();
		const hackathon = await hackathonService.findById(id);

		if (!hackathon) {
			return c.json(
				{ error: "Hackathon not found" },
				StatusCodes.NOT_FOUND,
			);
		}

		return c.json(hackathon);
	});
