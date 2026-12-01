import { Hono } from "hono";
import { hackathonRoute } from "./routes";
import { serveStatic } from "@hono/bun";
import { auth } from "./lib/auth";

const app = new Hono()
	.use("/*", serveStatic({ root: "./frontend/dist" }))
	.basePath("/api")
	.get("/health", (c) => {
		return c.json({ status: "ok" });
	})
	.all("/auth/*", (c) => auth.handler(c.req.raw))
	.route("/hackathons", hackathonRoute);

export type ApiType = typeof app;
export default app;
