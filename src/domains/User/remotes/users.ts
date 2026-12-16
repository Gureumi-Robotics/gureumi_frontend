import type { Role } from '@/domains/Auth/remotes/auth';
import { mockUsers } from '@/domains/User/mocks/users';

export interface UserListItem {
  id: number;
  username: string;
  name: string;
  role: Role;
  last_login_at: string | null;
  locked_at: string | null;
}

export function fetchUsers() {
  return Promise.resolve(mockUsers);
}
