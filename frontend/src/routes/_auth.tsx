import { tryCatch } from "@server/lib/try-catch";
import { currentUserQueryOptions } from "@/queries";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { z } from "zod";

const searchSchema = z.object({
  redirectTo: z.string().optional(),
});

export const Route = createFileRoute("/_auth")({
  validateSearch: searchSchema,
  beforeLoad: async ({ context }) => {
    const result = await tryCatch(context.queryClient.query(currentUserQueryOptions()));

    if (result.success) {
      throw redirect({ to: "/", replace: true });
    }

    return {};
  },
  component: () => <Outlet />,
});
