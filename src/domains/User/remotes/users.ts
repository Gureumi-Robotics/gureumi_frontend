import type { Role } from '@/domains/Auth/remotes/auth';
import { getMockPermissions, mockUserDetails, mockUsers } from '@/domains/User/mocks/users';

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

// 백엔드 POST /users 요청과 같은 모양
export interface PostUserParams {
  username: string;
  name: string;
  role: Role;
  password: string;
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

// TODO: 백엔드 호기별 권한 API가 아직 없어 가정한 모양. API 확정 시 맞춰 수정
export interface RobotPermission {
  robot_id: string;
  robot_name: string;
  connected: boolean;
  can_view: boolean;
  can_control: boolean;
}

// TODO: API 확정 시 apiClient 호출로 바꾸고 mocks 폴더 삭제
export function fetchUserPermissions({ id }: FetchUserParams) {
  return Promise.resolve(getMockPermissions(id));
}
