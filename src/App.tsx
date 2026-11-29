import { Navigate, Route, Routes } from 'react-router';
import { AppProviders } from '@/providers/AppProviders';
import { LoginPage } from '@/pages/LoginPage';
import { RobotControlPage } from '@/pages/RobotControlPage';

export function App() {
  return (
    <AppProviders>
      <Routes>
        <Route path="/" element={<RobotControlPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProviders>
  );
}
