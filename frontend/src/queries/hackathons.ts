import { client } from "@/lib/rpc";
import type { Hackathon } from "@/lib/rpc";
import { generateId } from "@server/lib/utils";
import type { CreateHackathonInput } from "@server/validations";
import { toast } from "sonner";
import {
	useQuery,
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";

export const HACKATHONS_KEY = "hackathons";

export type HackathonListItem = Hackathon & { isPending?: true };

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

export const useCreateHackathon = (ownerId: string) => {
	const queryClient = useQueryClient();
	const queryKey = [HACKATHONS_KEY];

	return useMutation({
		mutationFn: async (data: CreateHackathonInput) => {
			const res = await client.api.hackathons.$post({
				json: data,
			});

			if (!res.ok) throw new Error("Failed to create hackathon");

			return await res.json();
		},
		onMutate: async (data) => {
			await queryClient.cancelQueries({ queryKey });

			const previousHackathons =
				queryClient.getQueryData<HackathonListItem[]>(queryKey);
			const now = new Date().toISOString();
			const optimisticHackathon: HackathonListItem = {
				id: generateId(),
				name: data.name,
				slug: data.slug,
				description: data.description ?? null,
				location: data.location ?? null,
				isOnline: data.isOnline,
				startDate: data.startDate,
				endDate: data.endDate,
				registrationStartDate: data.registrationStartDate ?? null,
				registrationEndDate: data.registrationEndDate ?? null,
				maxTeamSize: 4,
				website: null,
				bannerUrl: null,
				logoUrl: null,
				ownerId,
				createdAt: now,
				updatedAt: now,
				isPending: true,
			};

			queryClient.setQueryData<HackathonListItem[]>(
				queryKey,
				(current = []) => [optimisticHackathon, ...current],
			);

			return {
				previousHackathons,
				optimisticId: optimisticHackathon.id,
			};
		},
		onError: (error, _data, context) => {
			if (context?.previousHackathons) {
				queryClient.setQueryData(queryKey, context.previousHackathons);
			} else if (context) {
				queryClient.setQueryData<HackathonListItem[]>(
					queryKey,
					(current = []) =>
						current.filter(
							(hackathon) =>
								hackathon.id !== context.optimisticId,
						),
				);
			}

			toast.error(
				error instanceof Error
					? error.message
					: "Failed to create hackathon",
			);
		},
		onSuccess: (createdHackathon, _data, context) => {
			queryClient.setQueryData<HackathonListItem[]>(
				queryKey,
				(current = []) => {
					if (!context) return [createdHackathon, ...current];

					const hasOptimisticHackathon = current.some(
						(hackathon) =>
							hackathon.id === context.optimisticId,
					);
					return hasOptimisticHackathon
						? current.map((hackathon) =>
								hackathon.id === context.optimisticId
									? createdHackathon
									: hackathon,
							)
						: [createdHackathon, ...current];
				},
			);
		},
		onSettled: () => {
			void queryClient.invalidateQueries({ queryKey });
		},
	});
};
