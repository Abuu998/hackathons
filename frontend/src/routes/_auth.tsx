import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { z } from "zod";

const searchSchema = z.object({
	redirectTo: z.string().optional(),
});

export const Route = createFileRoute("/_auth")({
	validateSearch: searchSchema,
	beforeLoad: async () => {
		const { authClient } = await import("@/lib/auth-client");
		const session = await authClient.getSession();

		if (session.data) {
			throw redirect({ to: "/", replace: true });
		}

		return {};
	},
	component: () => <Outlet />,
});
