import { HackathonList } from "@/components/hackathon-list";
import { tryCatch } from "@server/lib/try-catch";
import { hackathonQueryOptions } from "@/queries";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hackathons/")({
  beforeLoad: async ({ context }) => {
    const results = await tryCatch(context.queryClient.query(hackathonQueryOptions({})));

    if (!results.success) {
      return {
        hackathons: [],
      };
    }

    return {
      hackathons: results.data,
    };
  },
  component: HackathonsIndex,
});

function HackathonsIndex() {
  const { hackathons } = Route.useRouteContext();

  return (
    <main className="py-2">
      <div className="wrapper">
        <h2 className="text-2xl">All Hackathons</h2>
        <div className="mt-5 md:mt-8">
          {hackathons.length > 0 ? (
            <HackathonList data={hackathons} />
          ) : (
            <p className="text-muted-foreground">No hackathons found.</p>
          )}
        </div>
      </div>
    </main>
  );
}
