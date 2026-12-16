import type { Role } from '@/domains/Auth/remotes/auth';

export const roleLabels: Record<Role, string> = {
  admin: '관리자',
  operator: '운영자',
  viewer: '조회자',
};
