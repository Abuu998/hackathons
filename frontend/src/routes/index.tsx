import { HackathonList } from "@/components/hackathon-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { hackathonQueryOptions } from "@/queries";
import { tryCatch } from "@server/lib/try-catch";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, LaptopMinimal, MapPin, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  beforeLoad: async ({ context }) => {
    const results = await tryCatch(context.queryClient.query(hackathonQueryOptions({ limit: 3 })));

    if (!results.success) {
      return {
        hackathons: [],
      };
    }

    return {
      hackathons: results.data,
    };
  },
});

function Index() {
  const { hackathons } = Route.useRouteContext();
  const onlineCount = hackathons.filter((item) => item.isOnline).length;
  const onSiteCount = hackathons.length - onlineCount;

  return (
    <main className="p-2">
      <div className="wrapper space-y-12 py-6 md:space-y-16 md:py-10">
        <section className="relative isolate overflow-hidden rounded-2xl border bg-linear-to-br from-primary/10 via-background to-muted">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 -z-10 size-80 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="relative grid gap-8 p-6 sm:p-8 md:grid-cols-2 md:items-center md:p-10 lg:p-12">
            <div className="space-y-6">
              <Badge variant="secondary" className="gap-1.5 px-3 py-1">
                <Sparkles />
                Build, learn, and collaborate
              </Badge>
              <div className="space-y-4">
                <h1 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  Build something <span className="text-primary">extraordinary.</span>
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Find and Create hackathons that bring your ideas to life. Discover, create events,
                  meet fellow builders, and make something that matters.
                </p>
              </div>
              <Link to="/hackathons">
                <Button size="lg" className="p-2">
                  Explore hackathons
                  <ArrowRight />
                </Button>
              </Link>
            </div>

            <Card className="border-foreground/10 bg-card/80 shadow-lg backdrop-blur">
              <CardHeader>
                <CardTitle className="text-lg">Find your format</CardTitle>
                <CardDescription>
                  Choose, or create an event style that works for you.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-muted/60 px-4 py-3">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <LaptopMinimal className="size-4" />
                    Online
                  </span>
                  <span className="font-semibold tabular-nums">{onlineCount}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-muted/60 px-4 py-3">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4" />
                    On site
                  </span>
                  <span className="font-semibold tabular-nums">{onSiteCount}</span>
                </div>
                <p className="pt-1 text-xs text-muted-foreground">
                  {hackathons.length} {hackathons.length === 1 ? "event" : "events"} to explore
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="space-y-5" aria-labelledby="hackathons-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-primary">Discover</p>
              <h2
                id="hackathons-heading"
                className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Find your next challenge
              </h2>
            </div>
            {hackathons.length > 0 && (
              <Link to="/hackathons">
                <Badge variant="outline">
                  Explore all {hackathons.length}{" "}
                  {hackathons.length === 1 ? "hackathon" : "hackathons"}
                </Badge>
              </Link>
            )}
          </div>

          {hackathons.length > 0 ? (
            <HackathonList data={hackathons.slice(0, 3)} />
          ) : (
            <Card className="border-dashed bg-muted/20">
              <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Sparkles className="size-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-heading text-lg font-semibold">No hackathons yet</h3>
                  <p className="max-w-md text-sm text-muted-foreground">
                    Check back soon for new events and opportunities to build something great.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </section>
      </div>
    </main>
  );
}
