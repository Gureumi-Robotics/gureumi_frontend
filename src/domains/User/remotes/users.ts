import type { Role } from '@/domains/Auth/remotes/auth';
import { mockUserDetails, mockUsers } from '@/domains/User/mocks/users';

// GET /users
export interface UserListItem {
  id: number;
  username: string;
  name: string;
  role: Role;
  last_login_at: string | null;
  locked_at: string | null;
}

// GET /users/{id}
export interface UserDetail extends UserListItem {
  created_at: string;
  created_by: number | null;
  created_by_name: string | null;
  locked_reason: 'login_failed' | 'admin' | null;
  must_change_password: boolean;
}

export interface FetchUserParams {
  id: number;
}

// TODO: API 연결 시 apiClient.get<UserListItem[]>('/users')로 바꾸고 mocks 폴더 삭제
export function fetchUsers() {
  return Promise.resolve(mockUsers);
}

// TODO: API 연결 시 apiClient.get<UserDetail>(`/users/${id}`)로 바꾸고 mocks 폴더 삭제
export function fetchUser({ id }: FetchUserParams) {
  const user = mockUserDetails.find((detail) => detail.id === id);
  return user ? Promise.resolve(user) : Promise.reject(new Error('사용자를 찾을 수 없습니다.'));
}
