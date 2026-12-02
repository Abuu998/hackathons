import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/hackathons/_authenticated")({
	beforeLoad: async ({ location }) => {
		const { authClient } = await import("@/lib/auth-client");
		const session = await authClient.getSession();

		if (!session.data) {
			throw redirect({
				to: "/signin",
				search: { redirectTo: location.href },
			});
		}

		return { user: session.data.user };
	},
	component: () => <Outlet />,
});
