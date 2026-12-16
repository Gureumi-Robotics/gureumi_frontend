import { queryOptions } from '@tanstack/react-query';
import {
  fetchUser,
  fetchUserPermissions,
  fetchUsers,
  type FetchUserParams,
} from '@/domains/User/remotes/users';

export const userKeys = {
  list: ['users', 'list'] as const,
  detail: (id: number) => ['users', 'detail', id] as const,
  permissions: (id: number) => ['users', 'permissions', id] as const,
};

export const userQuery = {
  list: () => queryOptions({ queryKey: userKeys.list, queryFn: fetchUsers }),
  detail: (params: FetchUserParams) =>
    queryOptions({ queryKey: userKeys.detail(params.id), queryFn: () => fetchUser(params) }),
  permissions: (params: FetchUserParams) =>
    queryOptions({
      queryKey: userKeys.permissions(params.id),
      queryFn: () => fetchUserPermissions(params),
    }),
};
