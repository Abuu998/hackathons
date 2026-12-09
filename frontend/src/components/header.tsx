import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "./mode-toggle";
import { Code2, Compass, House, Plus } from "lucide-react";
import { AuthedUser, SignedIn, SignedOut } from "./auth/authed";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 12);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ease-out motion-reduce:transition-none ${
        isScrolled
          ? "border-border/80 bg-background/85 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-background/70"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`wrapper flex items-center justify-between transition-all duration-300 ease-out motion-reduce:transition-none ${
          isScrolled ? "h-14" : "h-16"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3 sm:gap-8">
          <Link
            to="/"
            aria-label="Hackathons home"
            className="group flex shrink-0 items-center gap-2 rounded-lg outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform duration-300 group-hover:-rotate-3">
              <Code2 className="size-5" />
            </span>
            <span className="hidden font-heading text-base font-semibold tracking-tight sm:inline">
              Hackathons
            </span>
          </Link>

          <div className="flex items-center gap-1 rounded-full border bg-muted/40 p-1">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              aria-label="Home"
              className="inline-flex items-center gap-2 rounded-full px-2 py-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-background hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm sm:px-3"
            >
              <House className="size-4 sm:hidden" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Link
              to="/hackathons"
              activeOptions={{ exact: true }}
              aria-label="Hackathons"
              className="inline-flex items-center gap-2 rounded-full px-2 py-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-background hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm sm:px-3"
            >
              <Compass className="size-4 sm:hidden" />
              <span className="hidden sm:inline">Explore</span>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-3">
          <div className="flex items-center gap-1">
            <SignedIn>
              <Link to="/hackathons/create">
                <Button variant="outline" className="px-2 text-xs sm:px-2.5 sm:text-sm">
                  <Plus />
                  Create Hackathon
                </Button>
              </Link>
            </SignedIn>
            <SignedOut>
              <Link to="/signin">
                <Button variant="outline" className="px-2 text-xs sm:px-2.5 sm:text-sm">
                  Sign in
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="px-2 text-xs sm:px-2.5 sm:text-sm">Sign up</Button>
              </Link>
            </SignedOut>
          </div>
          <ModeToggle />
          <SignedIn>
            <AuthedUser />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
}
