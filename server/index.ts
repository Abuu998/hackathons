import { Hono } from "hono";
import { cors } from "hono/cors";
import { hackathonRoute, authRoute } from "./routes";
import { serveStatic } from "@hono/bun";
import { auth } from "./lib/auth";
import { rateLimiter } from "hono-rate-limiter";

const frontendRoot = "./frontend/dist";
const serveFrontendIndex = serveStatic({ root: frontendRoot, path: "index.html" });

const app = new Hono()
	.use(cors())
	.use("/*", serveStatic({ root: frontendRoot }))
	.use(
		rateLimiter({
			limit: 100,
			keyGenerator: (c) => c.req.header("x-forwarded-for") ?? "",
		}),
	)
	.notFound(async (c) => {
		if (
			c.req.path === "/api" ||
			c.req.path.startsWith("/api/") ||
			!c.req.header("accept")?.includes("text/html")
		) {
			return c.text("404 Not Found", 404);
		}

		const response = await serveFrontendIndex(c, async () => {});
		return response ?? c.text("404 Not Found", 404);
	})
	.basePath("/api")
	.get("/healthz", (c) => {
		return c.json({ status: "ok" });
	})
	.on(["GET", "POST"], "/auth/*", (c) => auth.handler(c.req.raw))
	.route("/me", authRoute)
	.route("/hackathons", hackathonRoute);

export type ApiType = typeof app;
export default app;
