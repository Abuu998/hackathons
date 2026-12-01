import { HackathonList } from "@/components/hackathon-list";
import { hackathonQueryOptions } from "@/queries";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hackathons/")({
	loader: async ({ context }) => {
		const hackathons = await context.queryClient.query(
			hackathonQueryOptions(),
		);

		return { hackathons };
	},
	component: HackathonsIndex,
});

function HackathonsIndex() {
	const { hackathons } = Route.useLoaderData();

	return (
		<main className="p-2">
			<div className="wrapper">
				<h2 className="text-2xl">All Hackathons</h2>
				<div className="mt-5 md:mt-8">
					{hackathons.length > 0 ? (
						<HackathonList data={hackathons} />
					) : (
						<p className="text-muted-foreground">
							No hackathons found.
						</p>
					)}
				</div>
			</div>
		</main>
	);
}
