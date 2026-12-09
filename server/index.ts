import { Hono } from "hono";
import { cors } from "hono/cors";
import { hackathonRoute, authRoute } from "./routes";
import { serveStatic } from "@hono/bun";
import { auth } from "./lib/auth";
import { rateLimiter } from "hono-rate-limiter";

const app = new Hono()
	.use(cors())
	.use(
		rateLimiter({
			limit: 100,
			keyGenerator: (c) => c.req.header("x-forwarded-for") ?? "",
		}),
	)
	.basePath("/api")
	.get("/healthz", (c) => {
		return c.json({ status: "ok" });
	})
	.on(["GET", "POST"], "/auth/*", (c) => auth.handler(c.req.raw))
	.route("/me", authRoute)
	.route("/hackathons", hackathonRoute)
	.use("/*", serveStatic({ root: "./frontend/dist" }));

export type ApiType = typeof app;
export default app;
