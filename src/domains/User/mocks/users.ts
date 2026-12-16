import type { UserListItem } from '@/domains/User/remotes/users';

// 오늘·어제 표시를 확인할 수 있도록 오늘 기준 날짜 생성
function daysAgoAt(days: number, hours: number, minutes: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

export const mockUsers: UserListItem[] = [
  {
    id: 1,
    username: 'operator_a',
    name: '운영자 A',
    role: 'admin',
    last_login_at: daysAgoAt(0, 14, 12),
    locked_at: null,
  },
  {
    id: 2,
    username: 'operator_b',
    name: '운영자 B',
    role: 'operator',
    last_login_at: daysAgoAt(0, 14, 10),
    locked_at: null,
  },
  {
    id: 3,
    username: 'operator_c',
    name: '운영자 C',
    role: 'operator',
    last_login_at: daysAgoAt(1, 18, 40),
    locked_at: null,
  },
  {
    id: 4,
    username: 'viewer_d',
    name: '관제 보조 D',
    role: 'viewer',
    last_login_at: daysAgoAt(39, 9, 21),
    locked_at: null,
  },
  {
    id: 5,
    username: 'vendor_e',
    name: '외부 점검 E',
    role: 'viewer',
    last_login_at: daysAgoAt(44, 9, 14),
    locked_at: daysAgoAt(44, 9, 14),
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
