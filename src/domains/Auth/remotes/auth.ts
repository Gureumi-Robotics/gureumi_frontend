import { apiClient } from '@/remotes/apiClient';

export interface User {
  id: number;
  username: string;
}

export interface PostLoginParams {
  username: string;
  password: string;
}

export function postLogin(params: PostLoginParams) {
  return apiClient.post<User>('/auth/login', params).then((res) => res.data);
}

export function fetchMe() {
  return apiClient.get<User>('/auth/me').then((res) => res.data);
}

export function postLogout() {
  return apiClient.post<void>('/auth/logout').then((res) => res.data);
}
