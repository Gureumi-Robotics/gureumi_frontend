import { Suspense } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Navigate, Outlet, Route, Routes } from 'react-router';
import { authQuery } from '@/domains/Auth/hooks/authQuery';
import { AppProviders } from '@/providers/AppProviders';
import { LoginPage } from '@/pages/LoginPage';
import { RobotControlPage } from '@/pages/RobotControlPage';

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
          <Route path="/" element={<RobotControlPage />} />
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
