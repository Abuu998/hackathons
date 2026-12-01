import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";

interface MyRouterContext {
	queryClient: QueryClient;
}

function RootLayout() {
	const { queryClient } = Route.useRouteContext();

	return (
		<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
			<QueryClientProvider client={queryClient}>
				<Header />
				<div className="h-full">
					<Outlet />
				</div>
			</QueryClientProvider>
		</ThemeProvider>
	);
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	component: RootLayout,
});
