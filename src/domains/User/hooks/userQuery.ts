import { queryOptions } from '@tanstack/react-query';
import { fetchUser, fetchUsers, type FetchUserParams } from '@/domains/User/remotes/users';

export const userKeys = {
  list: ['users', 'list'] as const,
  detail: (id: number) => ['users', 'detail', id] as const,
};

export const userQuery = {
  list: () => queryOptions({ queryKey: userKeys.list, queryFn: fetchUsers }),
  detail: (params: FetchUserParams) =>
    queryOptions({ queryKey: userKeys.detail(params.id), queryFn: () => fetchUser(params) }),
};
