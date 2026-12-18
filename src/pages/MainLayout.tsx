import { useEffect, useState } from 'react';
import { matchPath, Outlet, useLocation } from 'react-router';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { AppLayout, LAYOUT_MIN_WIDTH } from '@/components/Layout/AppLayout';
import { Sidebar, type NavigationGroup } from '@/components/Layout/Sidebar';
import { TopBar } from '@/components/Layout/TopBar';
import { Tag } from '@/components/Tag/Tag';
import { authKeys, authQuery } from '@/domains/Auth/hooks/authQuery';
import { roleLabels } from '@/domains/Auth/constants/role';
import { postLogout } from '@/domains/Auth/remotes/auth';
import { useRobotStatusStore } from '@/domains/Robot/stores/robotStatusStore';

type MenuGroup = Omit<NavigationGroup, 'items'> & {
  items: (NavigationGroup['items'][number] & { adminOnly?: boolean })[];
};

const navigationGroups: MenuGroup[] = [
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
      { to: '/users', label: '사용자 · 권한', icon: 'users', adminOnly: true },
    ],
  },
];

const SIDEBAR_COLLAPSE_QUERY = `(max-width: ${LAYOUT_MIN_WIDTH}px)`;

export function MainLayout() {
  const [collapsed, setCollapsed] = useState(
    () => window.matchMedia(SIDEBAR_COLLAPSE_QUERY).matches,
  );
  const { pathname } = useLocation();
  const { data: user } = useSuspenseQuery(authQuery.me());
  const name = user?.name ?? '';
  const username = user?.username;
  const isAdmin = user?.role === 'admin';
  const visibleGroups = navigationGroups.map((group) => ({
    ...group,
    items: group.items.filter((item) => isAdmin || !item.adminOnly),
  }));
  const connectRobotStatus = useRobotStatusStore((state) => state.connect);
  const serverConnected = useRobotStatusStore((state) => state.connectionStatus === 'connected');
  const statusUnauthorized = useRobotStatusStore(
    (state) => state.connectionStatus === 'unauthorized',
  );
  const queryClient = useQueryClient();
  const logout = useMutation({
    mutationFn: postLogout,
    onSuccess: () => queryClient.setQueryData(authKeys.me, null),
  });

  const currentMenu = navigationGroups
    .flatMap((group) => group.items.map((item) => ({ group: group.label, ...item })))
    .find((item) => matchPath({ path: item.to, end: false }, pathname));

  useEffect(() => connectRobotStatus(username), [connectRobotStatus, username]);

  // 1008은 세션 만료일 수도 있어 로그인 정보 재확인, 만료면 RequireAuth가 로그인 화면으로 이동
  useEffect(() => {
    if (statusUnauthorized) queryClient.invalidateQueries({ queryKey: authKeys.me });
  }, [statusUnauthorized, queryClient]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(SIDEBAR_COLLAPSE_QUERY);
    const handleChange = (event: MediaQueryListEvent) => setCollapsed(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <AppLayout
      sidebar={
        <Sidebar
          groups={visibleGroups}
          collapsed={collapsed}
          onToggle={() => setCollapsed((prev) => !prev)}
          user={{
            name,
            role: user ? roleLabels[user.role] : '',
            initial: name.charAt(0).toUpperCase(),
          }}
          onLogout={() => logout.mutate()}
        />
      }
      topBar={
        <TopBar
          title={currentMenu?.label ?? ''}
          breadcrumb={currentMenu && `${currentMenu.group} / ${currentMenu.label}`}
          roleTag={currentMenu?.adminOnly && <Tag tone="processing">관리자 전용</Tag>}
          connected={serverConnected}
          // 알림 데이터 연결 전 임시값
          notificationCount={0}
          onNotifications={() => {}}
        />
      }
    >
      <Outlet />
    </AppLayout>
  );
}
