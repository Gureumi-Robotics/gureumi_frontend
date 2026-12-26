import type { Role } from '@/domains/Auth/remotes/auth';
import { getMockPermissions } from '@/domains/User/mocks/users';
import { apiClient } from '@/remotes/apiClient';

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

export function fetchUsers() {
  return apiClient.get<UserListItem[]>('/users').then((res) => res.data);
}

export function fetchUser({ id }: FetchUserParams) {
  return apiClient.get<UserDetail>(`/users/${id}`).then((res) => res.data);
}

export function postUser(params: PostUserParams) {
  return apiClient.post<UserDetail>('/users', params).then((res) => res.data);
}

// 백엔드 PATCH /users/{id}
export interface UpdateUserParams {
  id: number;
  name?: string;
  role?: Role;
}

export function updateUser({ id, ...body }: UpdateUserParams) {
  return apiClient.patch<UserDetail>(`/users/${id}`, body).then((res) => res.data);
}

// 잠금·해제 공통
export interface PostUserStatusParams {
  id: number;
}

export function postUserLock({ id }: PostUserStatusParams) {
  return apiClient.post<UserDetail>(`/users/${id}/lock`).then((res) => res.data);
}

export function postUserUnlock({ id }: PostUserStatusParams) {
  return apiClient.post<UserDetail>(`/users/${id}/unlock`).then((res) => res.data);
}

export interface PostPasswordResetParams {
  id: number;
  password: string;
}

export function postPasswordReset({ id, password }: PostPasswordResetParams) {
  return apiClient
    .post<UserDetail>(`/users/${id}/password-reset`, { password })
    .then((res) => res.data);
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
