import { queryOptions } from '@tanstack/react-query';
import { apiClient } from '@/remotes/apiClient';
import { fetchMap } from '@/domains/Map/remotes/mapRequest';

export const mapKeys = {
  detail: (mapId: string) => ['maps', mapId] as const,
};

export const mapQuery = {
  detail: (mapId: string) =>
    queryOptions({
      queryKey: mapKeys.detail(mapId),
      queryFn: ({ signal }) => fetchMap(apiClient, mapId, signal, window.location.href),
      staleTime: 60_000,
      refetchOnWindowFocus: true,
      retry: false,
    }),
};
