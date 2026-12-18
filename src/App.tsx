import { Suspense } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Navigate, Outlet, Route, Routes } from 'react-router';
import { authQuery } from '@/domains/Auth/hooks/authQuery';
import { AppProviders } from '@/providers/AppProviders';
import { LoginPage } from '@/pages/LoginPage';
import { MainLayout } from '@/pages/MainLayout';
import { PlaceholderPage } from '@/pages/PlaceholderPage';
import { RobotControlPage } from '@/pages/RobotControlPage';
import { RobotLogPage } from '@/pages/RobotLogPage';
import { UserPermissionPage } from '@/pages/UserPermissionPage';

export function App() {
  return (
    <AppProviders>
      <Routes>
        <Route
          element={
            <Suspense fallback={null}>
              <RequireAuth />
            </Suspense>
          }
        >
          <Route element={<MainLayout />}>
            <Route path="/" element={<Navigate to="/control" replace />} />
            <Route path="/dashboard" element={<PlaceholderPage title="대시보드" />} />
            <Route path="/control" element={<RobotControlPage />} />
            <Route path="/device" element={<PlaceholderPage title="장치 상태" />} />
            <Route path="/map" element={<PlaceholderPage title="지도 · 배달 경로" />} />
            <Route path="/delivery" element={<PlaceholderPage title="배달 작업" />} />
            <Route path="/notifications" element={<PlaceholderPage title="이상 상태 알림" />} />
            <Route path="/logs" element={<RobotLogPage />} />
            <Route element={<RequireAdmin />}>
              <Route path="/users" element={<UserPermissionPage />} />
            </Route>
          </Route>
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProviders>
  );
}

function RequireAuth() {
  const { data: user } = useSuspenseQuery(authQuery.me());
  if (user === null) return <Navigate to="/login" replace />;
  return <Outlet />;
}

// 관리자가 아니면 주소를 직접 입력해도 첫 화면으로 돌려보냄
function RequireAdmin() {
  const { data: user } = useSuspenseQuery(authQuery.me());
  if (user?.role !== 'admin') return <Navigate to="/" replace />;
  return <Outlet />;
}
