import { sessionMiddleware } from "@server/middlewares";
import { Hono } from "hono";
import { hackathonService } from "@server/services";
import {
	createHackathonValidator,
	hackathonQueryValidator,
} from "@server/middlewares";
import { StatusCodes } from "http-status-codes";
import { tryCatch } from "@server/lib/try-catch";

const app = new Hono();

export const hackathonRoute = app
	.get("/", hackathonQueryValidator, async (c) => {
		const { limit, offset } = c.req.valid("query");

		const results = await tryCatch(
			hackathonService.findAll({ limit, offset }),
		);

		if (!results.success) {
			return c.json(
				{ error: "Unexpected error occurred" },
				StatusCodes.INTERNAL_SERVER_ERROR,
			);
		}

		return c.json({ hackathons: results.data });
	})
	.post("/", sessionMiddleware, createHackathonValidator, async (c) => {
		const user = c.var.session!.user;
		const data = c.req.valid("json");

		const results = await tryCatch(hackathonService.create(user.id, data));

		if (!results.success) {
			return c.json(
				{ error: "Unexpected error occurred" },
				StatusCodes.INTERNAL_SERVER_ERROR,
			);
		}
		return c.json({ hackathon: results.data }, StatusCodes.CREATED);
	})
	.get("/:id", async (c) => {
		const { id } = c.req.param();
		const results = await tryCatch(hackathonService.findById(id));

		if (!results.success) {
			return c.json(
				{ error: "Unexpected error occurred" },
				StatusCodes.INTERNAL_SERVER_ERROR,
			);
		}

		if (!results.data) {
			return c.json(
				{ error: "Hackathon not found" },
				StatusCodes.NOT_FOUND,
			);
		}

		return c.json({ hackathon: results.data });
	});
