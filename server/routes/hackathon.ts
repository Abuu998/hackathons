import { sessionMiddleware } from "@server/middlewares";
import { Hono } from "hono";
import { hackathonService } from "@server/services";
import { createHackathonValidator } from "@server/middlewares";
import { StatusCodes } from "http-status-codes";

const app = new Hono();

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
