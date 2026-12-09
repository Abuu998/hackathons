import { tryCatch } from "@server/lib/try-catch";
import { currentUserQueryOptions } from "@/queries";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/hackathons/_authenticated")({
  beforeLoad: async ({ location, context }) => {
    const result = await tryCatch(context.queryClient.query(currentUserQueryOptions()));

    if (!result.success) {
      throw redirect({
        to: "/signin",
        search: { redirectTo: location.href },
      });
    }

    return { user: result.data.user };
  },
  component: () => <Outlet />,
});
