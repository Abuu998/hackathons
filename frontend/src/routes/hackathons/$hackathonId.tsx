import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";
import { hackathonQueryOptions } from "@/queries";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  LaptopMinimal,
  MapPin,
  Pencil,
  Users,
  Trash2,
  UserPlus,
} from "lucide-react";

export const Route = createFileRoute("/hackathons/$hackathonId")({
  loader: async ({ context, params }) => {
    const hackathons = await context.queryClient.query(hackathonQueryOptions({}));
    const hackathon = hackathons.find((item) => item.id === params.hackathonId);

    if (!hackathon) {
      throw notFound();
    }

    return { hackathon };
  },
  component: HackathonDetail,
});

function formatDate(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? value : format(date, "EEE, dd MMM, yyyy 'at' h:mm a");
}

function HackathonDetail() {
  const { hackathon } = Route.useLoaderData();
  const { data: session } = authClient.useSession();
  const isOwner = session?.user.id === hackathon.ownerId;
  const location = hackathon.isOnline ? "Online" : hackathon.location || "Location to be announced";
  const showComingSoon = (action: string) => {
    toast.info(`${action} functionality is coming soon.`);
  };

  return (
    <main className="p-2">
      <div className="wrapper space-y-6 py-6 md:space-y-8 md:py-10">
        <Link
          to="/hackathons"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to hackathons
        </Link>

        <section className="relative isolate overflow-hidden rounded-xl border bg-linear-to-br from-primary/20 via-background to-muted">
          {hackathon.bannerUrl && (
            <img
              src={hackathon.bannerUrl}
              alt=""
              className="absolute inset-0 -z-10 size-full object-cover opacity-25"
            />
          )}
          <div className="flex min-h-64 flex-col justify-end gap-5 p-6 md:min-h-80 md:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className={hackathon.isOnline ? "border-emerald-700 text-emerald-600" : ""}
              >
                {hackathon.isOnline ? <LaptopMinimal /> : <MapPin />}
                {hackathon.isOnline ? "Online" : "On site"}
              </Badge>
              {!hackathon.isOnline && hackathon.location && (
                <span className="text-sm text-muted-foreground">{hackathon.location}</span>
              )}
            </div>

            <div className="flex items-end gap-4">
              {hackathon.logoUrl && (
                <img
                  src={hackathon.logoUrl}
                  alt={`${hackathon.name} logo`}
                  className="hidden size-16 rounded-lg border bg-background object-contain p-1 sm:block"
                />
              )}
              <div className="space-y-2">
                <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-5xl">
                  {hackathon.name}
                </h1>
                <p className="max-w-3xl text-sm text-muted-foreground md:text-base">
                  {hackathon.description || "No description provided."}
                </p>
              </div>
            </div>
          </div>
        </section>

        <Card>
          <CardHeader>
            <CardTitle>Hackathon actions</CardTitle>
            <CardDescription>
              {isOwner ? "Join this event or manage its details." : "Take part in this hackathon."}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button onClick={() => showComingSoon("Joining")}>
              <UserPlus />
              Join hackathon
            </Button>
            {isOwner && (
              <>
                <Button variant="outline" onClick={() => showComingSoon("Editing")}>
                  <Pencil />
                  Edit
                </Button>
                <Button variant="destructive" onClick={() => showComingSoon("Deleting")}>
                  <Trash2 />
                  Delete
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarDays className="size-5 text-primary" />
                Event schedule
              </CardTitle>
              <CardDescription>Key dates for this hackathon</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Starts</p>
                <p className="mt-1 font-medium">{formatDate(hackathon.startDate)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ends</p>
                <p className="mt-1 font-medium">{formatDate(hackathon.endDate)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registration opens</p>
                <p className="mt-1 font-medium">
                  {hackathon.registrationStartDate
                    ? formatDate(hackathon.registrationStartDate)
                    : "Not specified"}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registration closes</p>
                <p className="mt-1 font-medium">
                  {hackathon.registrationEndDate
                    ? formatDate(hackathon.registrationEndDate)
                    : "Not specified"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event details</CardTitle>
              <CardDescription>Where it takes place and how to get involved</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-start gap-3">
                {hackathon.isOnline ? (
                  <LaptopMinimal className="mt-0.5 size-5 text-muted-foreground" />
                ) : (
                  <MapPin className="mt-0.5 size-5 text-muted-foreground" />
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="mt-1 font-medium">{location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 size-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Team size</p>
                  <p className="mt-1 font-medium">Up to {hackathon.maxTeamSize} participants</p>
                </div>
              </div>
              {hackathon.website && (
                <Button
                  render={<a href={hackathon.website} target="_blank" rel="noreferrer" />}
                  variant="outline"
                >
                  Visit website
                  <ExternalLink />
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
