import { hc, type InferResponseType } from "hono/client";
import type { ApiType } from "@server/index";

export const client = hc<ApiType>("/");

type HackathonsResponse = Extract<
  InferResponseType<typeof client.api.hackathons.$get>,
  { hackathons: unknown }
>;

export type Hackathon = HackathonsResponse["hackathons"][number];
