import { Hono } from "hono";
import { hackathonRoute } from "./routes";
import { serveStatic } from "@hono/bun";
// import { cors } from "hono/cors";
import { auth } from "./lib/auth";
// import { env } from "./lib/env";

const app = new Hono()
	.use("/*", serveStatic({ root: "./frontend/dist" }))
	.basePath("/api")
	.get("/health", (c) => {
		return c.json({ status: "ok" });
	})
	// .use(
	// 	"/auth/*",
	// 	cors({
	// 		origin: env.ALLOWED_ORIGINS,
	// 		credentials: true,
	// 	}),
	// )
	.on(["GET", "POST"], "/auth/**", (c) => auth.handler(c.req.raw))
	.route("/hackathons", hackathonRoute);

export type ApiType = typeof app;
export default app;
