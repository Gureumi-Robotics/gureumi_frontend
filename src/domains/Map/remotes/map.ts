import { isAxiosError } from 'axios';
import { queryOptions } from '@tanstack/react-query';
import { apiClient } from '@/remotes/apiClient';
import { fetchMap } from './mapRequest';

export const mapQuery = (mapId: string) =>
  queryOptions({
    queryKey: ['maps', mapId],
    queryFn: ({ signal }) => fetchMap(apiClient, mapId, signal, window.location.href),
    staleTime: 60_000,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
    retry: false,
  });

export function getMapErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (error.response?.status === 404) return '등록된 지도가 없습니다.';
    if (error.response?.status === 401) return '로그인이 만료되었습니다. 다시 로그인해 주세요.';
    if (error.response?.status === 409) return '지도가 변경되었습니다. 다시 불러와 주세요.';
    if (!error.response) return '서버에 연결할 수 없습니다. 연결 상태를 확인해 주세요.';
    return '지도를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
  }
  return error instanceof Error ? error.message : '지도를 불러오지 못했습니다.';
}
