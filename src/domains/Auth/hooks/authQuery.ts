import { isAxiosError } from 'axios';
import { queryOptions } from '@tanstack/react-query';
import { fetchMe, type User } from '@/domains/Auth/remotes/auth';

export const authKeys = {
  me: ['auth', 'me'] as const,
};

export const authQuery = {
  me: () =>
    queryOptions({
      queryKey: authKeys.me,
      queryFn: (): Promise<User | null> =>
        fetchMe().catch((error) => {
          if (isAxiosError(error) && error.response?.status === 401) return null;
          throw error;
        }),
    }),
};
