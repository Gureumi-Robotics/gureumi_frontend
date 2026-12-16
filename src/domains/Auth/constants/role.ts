import type { Role } from '@/domains/Auth/remotes/auth';
import type { Tone } from '@/styles/tokens';

export const roleLabels: Record<Role, string> = {
  admin: '관리자',
  operator: '운영자',
  viewer: '조회자',
};

export const roleTones: Record<Role, Tone> = {
  admin: 'processing',
  operator: 'default',
  viewer: 'default',
};
