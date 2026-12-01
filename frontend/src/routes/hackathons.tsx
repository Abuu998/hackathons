import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hackathons")({
	component: Hackathons,
});

function Hackathons() {
	return <div className="p-2">Hello from Hackathons!</div>;
}
