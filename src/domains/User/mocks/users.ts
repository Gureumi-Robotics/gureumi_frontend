import type { UserListItem } from '@/domains/User/remotes/users';

export const mockUsers: UserListItem[] = [
  {
    id: 1,
    username: 'operator_a',
    name: '운영자 A',
    role: 'admin',
    last_login_at: '2026-12-04T14:12:08+09:00',
    locked_at: null,
  },
  {
    id: 2,
    username: 'operator_b',
    name: '운영자 B',
    role: 'operator',
    last_login_at: '2026-12-04T14:10:22+09:00',
    locked_at: null,
  },
  {
    id: 3,
    username: 'operator_c',
    name: '운영자 C',
    role: 'operator',
    last_login_at: '2026-12-03T18:40:51+09:00',
    locked_at: null,
  },
  {
    id: 4,
    username: 'viewer_d',
    name: '관제 보조 D',
    role: 'viewer',
    last_login_at: '2026-11-07T09:21:40+09:00',
    locked_at: null,
  },
  {
    id: 5,
    username: 'vendor_e',
    name: '외부 점검 E',
    role: 'viewer',
    last_login_at: '2026-11-02T09:14:03+09:00',
    locked_at: '2026-11-02T09:14:03+09:00',
  },
  {
    id: 6,
    username: 'operator_f',
    name: '신규 운영자 F',
    role: 'operator',
    last_login_at: null,
    locked_at: null,
  },
];
