import { queryOptions } from '@tanstack/react-query';
import { fetchUsers } from '@/domains/User/remotes/users';

export const userKeys = {
  list: ['users', 'list'] as const,
};

export const userQuery = {
  list: () => queryOptions({ queryKey: userKeys.list, queryFn: fetchUsers }),
};
