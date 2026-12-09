import type { NavigationGroup } from '../../src/components/Layout/Sidebar';

export const navigationGroups: NavigationGroup[] = [
  {
    label: '모니터링',
    items: [
      { id: 'dashboard', label: '대시보드', icon: 'dashboard' },
      { id: 'control', label: '호기 관제', icon: 'control' },
      { id: 'device', label: '장치 상태', icon: 'cpu' },
    ],
  },
  {
    label: '운행',
    items: [
      { id: 'map', label: '지도 · 배달 경로', icon: 'map' },
      { id: 'delivery', label: '배달 작업', icon: 'box' },
    ],
  },
  {
    label: '관리',
    items: [
      { id: 'notifications', label: '이상 상태 알림', icon: 'bell', badge: 5 },
      { id: 'logs', label: '로그 조회', icon: 'list' },
      { id: 'users', label: '사용자 · 권한', icon: 'users' },
    ],
  },
];

export const sampleUser = { name: '운영자 A', role: '관리자', initial: 'A' };
