import { queryOptions, useQuery } from "@tanstack/react-query";
import { client } from "@/lib/rpc";

export const CURRENT_USER_KEY = "current-user";

export const currentUserQueryOptions = () =>
  queryOptions({
    queryKey: [CURRENT_USER_KEY],
    queryFn: async () => {
      const res = await client.api.me.$get();

      if (!res.ok) throw new Error("Failed to fetch current user");

      return await res.json();
    },
    staleTime: Infinity,
  });

export const useCurrentUserQuery = () => useQuery(currentUserQueryOptions());
