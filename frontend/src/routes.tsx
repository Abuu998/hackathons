import { Link, RouterProvider, createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";

import { routeTree } from "./routeTree.gen";
import { Button } from "./components/ui/button";

export function getRouter() {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: {
      queryClient,
    },
    defaultNotFoundComponent: () => (
      <main className="py-2 min-h-dvh flex items-center justify-center">
        <div className="wrapper flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-7xl">404</h1>
            <p className="text-muted-foreground">
              Oops! We can't seem to find the page you are looking for.
            </p>

            <Link to="/" className="mt-2">
              <Button>Back Home</Button>
            </Link>
          </div>
        </div>
      </main>
    ),
  });

  return router;
}

export function App() {
  return <RouterProvider router={getRouter()} />;
}

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
