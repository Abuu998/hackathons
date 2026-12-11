import { Card } from "@/components/ui/card";
import { Code2, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  footer: ReactNode;
  children: ReactNode;
};

export function AuthPage({ eyebrow, title, description, footer, children }: Props) {
  return (
    <main className="relative flex min-h-[calc(100dvh-4rem)] items-center justify-center overflow-hidden bg-linear-to-b from-primary/5 via-background to-muted/30 p-4 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-12 size-80 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="wrapper relative flex w-full max-w-5xl items-center justify-center">
        <Card className="grid w-full gap-0 overflow-hidden p-0 shadow-xl lg:grid-cols-2">
          <aside className="relative hidden min-h-152 flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary-foreground/10 blur-3xl"
            />
            <div className="relative flex items-center gap-2 font-heading text-lg font-semibold">
              <Code2 className="size-6" />
              Hackathons
            </div>
            <div className="relative space-y-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1 text-xs font-medium text-primary-foreground">
                <Sparkles className="size-3.5" />
                Build something meaningful
              </p>
              <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight">
                Ideas get better when you build them together.
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/75">
                Find your next challenge, meet your team, and turn something you care about into
                something real.
              </p>
            </div>
            <p className="relative text-xs text-primary-foreground/60">
              Build · Learn · Collaborate
            </p>
          </aside>

          <section className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
            <div className="w-full max-w-md space-y-8">
              <div className="space-y-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary lg:hidden">
                  <Code2 className="size-5" />
                </div>
                <p className="text-sm font-medium text-primary">{eyebrow}</p>
                <div className="space-y-1.5">
                  <h1 className="font-heading text-3xl font-semibold tracking-tight">{title}</h1>
                  <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </div>
              {children}
              {footer}
            </div>
          </section>
        </Card>
      </div>
    </main>
  );
}
