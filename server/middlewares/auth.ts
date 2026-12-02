import { auth } from "@server/lib/auth";
import { createMiddleware } from "hono/factory";

type Env = {
	Variables: {
		user: typeof auth.$Infer.Session.user | null;
	};
};
export const sessionMiddleware = createMiddleware<Env>(async (c, next) => {
	const session = await auth.api.getSession({
		headers: c.req.raw.headers,
	});

	if (!session) {
		return c.json({ error: "Unauthorized" }, 401);
	}

	c.set("user", session.user);
	await next();
});
