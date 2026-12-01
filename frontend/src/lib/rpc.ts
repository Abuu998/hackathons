import { hc, type InferResponseType } from "hono/client";
import type { ApiType } from "@server/index";

export const client = hc<ApiType>("/api");

export type Hackathon = InferResponseType<
	typeof client.api.hackathons.$get
>[number];
