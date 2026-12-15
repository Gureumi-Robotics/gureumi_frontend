import { useState } from 'react';
import { Outlet } from 'react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { AppLayout } from '@/components/Layout/AppLayout';
import { Sidebar, type NavigationGroup } from '@/components/Layout/Sidebar';
import { authQuery } from '@/domains/Auth/hooks/authQuery';

const navigationGroups: NavigationGroup[] = [
  {
    label: '모니터링',
    items: [
      { to: '/dashboard', label: '대시보드', icon: 'dashboard' },
      { to: '/control', label: '호기 관제', icon: 'control' },
      { to: '/device', label: '장치 상태', icon: 'cpu' },
    ],
  },
  {
    label: '운행',
    items: [
      { to: '/map', label: '지도 · 배달 경로', icon: 'map' },
      { to: '/delivery', label: '배달 작업', icon: 'box' },
    ],
  },
  {
    label: '관리',
    items: [
      { to: '/notifications', label: '이상 상태 알림', icon: 'bell' },
      { to: '/logs', label: '로그 조회', icon: 'list' },
      { to: '/users', label: '사용자 · 권한', icon: 'users' },
    ],
  },
];

const TEMP_ROLE = 'admin';

export function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { data: user } = useSuspenseQuery(authQuery.me());
  const username = user?.username ?? '';

  return (
    <AppLayout
      sidebar={
        <Sidebar
          groups={navigationGroups}
          collapsed={collapsed}
          onToggle={() => setCollapsed((prev) => !prev)}
          user={{ name: username, role: TEMP_ROLE, initial: username.charAt(0).toUpperCase() }}
        />
      }
      topBar={null}
    >
      <Outlet />
    </AppLayout>
  );
}
