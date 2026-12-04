import { client } from "@/lib/rpc";
import type { CreateHackathonInput } from "@server/validations";
import {
	useQuery,
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";

export const HACKATHONS_KEY = "hackathons";

export const hackathonQueryOptions = () =>
	queryOptions({
		queryKey: [HACKATHONS_KEY],
		queryFn: async () => {
			const res = await client.api.hackathons.$get();

			if (!res.ok) throw new Error("Failed to fetch hackathons");

			return await res.json();
		},
		gcTime: 60 * 60 * 24 * 1000, // refetch every 24 hours unless invalidated
	});

export const useHackathonQuery = () => useQuery(hackathonQueryOptions());

export const useCreateHackathon = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (data: CreateHackathonInput) => {
			const res = await client.api.hackathons.$post({ json: data });

			if (!res.ok) throw new Error("Failed to create hackathon");

			return await res.json();
		},
		onSuccess: async () => {
			void queryClient.invalidateQueries({
				queryKey: [HACKATHONS_KEY],
			});
		},
	});
};
