import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { HackathonListItem } from "@/queries";
import { format } from "date-fns";
import { CalendarDays, LaptopMinimal, LoaderCircle, MapPin, Users } from "lucide-react";

type Props = {
  item: HackathonListItem;
};

function formatEventDate(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : format(date, "MMM d, yyyy");
}

export function HackathonItem({ item }: Props) {
  const startDate = formatEventDate(item.startDate);
  const endDate = formatEventDate(item.endDate);
  const dateRange =
    startDate && endDate
      ? `${startDate} - ${endDate}`
      : startDate || endDate || "Dates to be announced";

  return (
    <Card className="h-full gap-0 py-0 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary/25 group-focus-visible:ring-2 group-focus-visible:ring-ring">
      <div className="relative h-36 overflow-hidden bg-linear-to-br from-primary/20 via-background to-muted">
        {item.bannerUrl && (
          <img
            src={item.bannerUrl}
            alt=""
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover/card:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-background/50 to-transparent" />
        <div className="absolute left-4 top-4">
          <Badge
            variant="outline"
            className={
              item.isOnline
                ? "border-emerald-700 bg-background/85 text-emerald-600 backdrop-blur dark:text-emerald-400"
                : "bg-background/85 backdrop-blur"
            }
          >
            {item.isOnline ? <LaptopMinimal /> : <MapPin />}
            {item.isOnline ? "Online" : "On site"}
          </Badge>
        </div>
        {item.isPending && (
          <div className="absolute right-4 top-4">
            <Badge variant="secondary">
              <LoaderCircle className="animate-spin" />
              Creating
            </Badge>
          </div>
        )}
        {item.logoUrl && (
          <div className="absolute bottom-3 right-4 flex size-12 items-center justify-center overflow-hidden rounded-lg border bg-background p-1 shadow-sm">
            <img
              src={item.logoUrl}
              alt={`${item.name} logo`}
              className="size-full object-contain"
            />
          </div>
        )}
      </div>

      <CardHeader className="gap-2 px-5 pb-4 pt-5">
        <CardTitle className="text-lg font-semibold leading-snug">
          <h3 className="line-clamp-2">{item.name}</h3>
        </CardTitle>
        <CardDescription className="line-clamp-2 min-h-10 leading-relaxed">
          {item.description || "More details coming soon."}
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-auto border-t px-5 py-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <div className="flex min-w-0 items-center gap-1.5">
            <CalendarDays className="size-4 shrink-0" />
            <span className="truncate">{dateRange}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="size-4 shrink-0" />
            <span>Up to {item.maxTeamSize}</span>
          </div>
          {!item.isOnline && item.location && (
            <div className="flex min-w-0 items-center gap-1.5">
              <MapPin className="size-4 shrink-0" />
              <span className="truncate">{item.location}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
