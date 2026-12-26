import { isAxiosError } from 'axios';

const NETWORK_ERROR_MESSAGE = '서버에 연결할 수 없어요. 연결 상태를 확인해 주세요.';

export function getErrorMessage(error: unknown, fallback: string) {
  if (!isAxiosError(error)) return fallback;
  if (!error.response) return NETWORK_ERROR_MESSAGE;
  const detail = error.response.data?.detail;
  return typeof detail === 'string' ? detail : fallback;
}
