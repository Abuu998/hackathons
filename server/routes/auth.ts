import { sessionMiddleware } from "@server/middlewares";
import { Hono } from "hono";
import { StatusCodes } from "http-status-codes";

const app = new Hono();

export const authRoute = app.get("/", sessionMiddleware, async (c) => {
	const session = c.var.session;

	if (!session) {
		return c.json({ user: null }, StatusCodes.UNAUTHORIZED);
	}

	return c.json({ user: session.user });
});
