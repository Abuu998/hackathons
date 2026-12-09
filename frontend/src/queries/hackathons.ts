import { client } from "@/lib/rpc";
import type { Hackathon } from "@/lib/rpc";
import { generateId } from "@server/lib/utils";
import type { CreateHackathon } from "@server/validations";
import { toast } from "sonner";
import { useQuery, queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";

export const HACKATHONS_KEY = "hackathons";

export type HackathonListItem = Hackathon & { isPending?: true };

export const hackathonQueryOptions = ({
  limit = 10,
  offset = 0,
}: {
  limit?: number;
  offset?: number;
}) =>
  queryOptions({
    queryKey: [HACKATHONS_KEY, { limit }, { offset }],
    queryFn: async () => {
      const res = await client.api.hackathons.$get({
        query: {
          limit: limit.toString(),
          offset: offset.toString(),
        },
      });

      if (!res.ok) throw new Error("Failed to fetch hackathons");

      const data = await res.json();
      return data.hackathons;
    },
    staleTime: 60 * 60 * 24 * 1000, // refetch every 24 hours unless invalidated
  });

export const useHackathonQuery = () => useQuery(hackathonQueryOptions({}));

export const useCreateHackathon = (ownerId: string) => {
  const queryClient = useQueryClient();
  const queryKey = [HACKATHONS_KEY] as const;

  const updateFirstPage = (updater: (hackathons: HackathonListItem[]) => HackathonListItem[]) => {
    for (const [key, hackathons] of queryClient.getQueriesData<HackathonListItem[]>({ queryKey })) {
      const offset =
        typeof key[2] === "object" && key[2] !== null
          ? (key[2] as { offset?: number }).offset
          : undefined;

      if (key.length > 1 && offset !== undefined && offset !== 0) {
        continue;
      }

      if (hackathons) {
        queryClient.setQueryData(key, updater(hackathons));
      }
    }
  };

  return useMutation({
    mutationFn: async (data: CreateHackathon) => {
      const res = await client.api.hackathons.$post({
        json: data,
      });

      if (!res.ok) throw new Error("Failed to create hackathon");

      const resData = await res.json();
      return resData.hackathon;
    },
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey });

      const previousHackathons = queryClient.getQueriesData<HackathonListItem[]>({ queryKey });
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

      updateFirstPage((current) => [optimisticHackathon, ...current]);

      return {
        previousHackathons,
        optimisticId: optimisticHackathon.id,
      };
    },
    onError: (error, _data, context) => {
      if (context) {
        for (const [key, previousHackathons] of context.previousHackathons) {
          queryClient.setQueryData(key, previousHackathons);
        }
      }

      toast.error(error instanceof Error ? error.message : "Failed to create hackathon");
    },
    onSuccess: (createdHackathon, _data, context) => {
      updateFirstPage((current) => {
        if (!context) return [createdHackathon, ...current];

        const hasOptimisticHackathon = current.some(
          (hackathon) => hackathon.id === context.optimisticId,
        );
        return hasOptimisticHackathon
          ? current.map((hackathon) =>
              hackathon.id === context.optimisticId ? createdHackathon : hackathon,
            )
          : [createdHackathon, ...current];
      });
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey });
    },
  });
};
