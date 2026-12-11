import type { HackathonListItem } from "@/queries";
import { HackathonItem } from "./hackathon-item";
import { Link } from "@tanstack/react-router";

type Props = {
  data: HackathonListItem[];
};

export function HackathonList({ data }: Props) {
  return (
    <section aria-label="Hackathon listings">
      <ul className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((item) => (
          <li key={item.id} className="min-w-0">
            {item.isPending ? (
              <div aria-busy="true" className="group block h-full">
                <HackathonItem item={item} />
              </div>
            ) : (
              <Link
                to="/hackathons/$hackathonId"
                params={{
                  hackathonId: item.id,
                }}
                className="group block h-full rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <HackathonItem item={item} />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
