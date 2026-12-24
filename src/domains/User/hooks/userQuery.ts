import { queryOptions } from '@tanstack/react-query';
import {
  fetchUser,
  fetchUserPermissions,
  fetchUsers,
  type FetchUserParams,
} from '@/domains/User/remotes/users';

export const userKeys = {
  all: ['users'] as const,
  list: () => [...userKeys.all, 'list'] as const,
  detail: (id: number) => [...userKeys.all, 'detail', id] as const,
  permissions: (id: number) => [...userKeys.all, 'permissions', id] as const,
};

export const userQuery = {
  list: () => queryOptions({ queryKey: userKeys.list(), queryFn: fetchUsers }),
  detail: (params: FetchUserParams) =>
    queryOptions({ queryKey: userKeys.detail(params.id), queryFn: () => fetchUser(params) }),
  permissions: (params: FetchUserParams) =>
    queryOptions({
      queryKey: userKeys.permissions(params.id),
      queryFn: () => fetchUserPermissions(params),
    }),
};
