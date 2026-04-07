import { Routes, Route, Navigate } from 'react-router-dom';
import './assets/css/common.css';

import SplashPage from './pages/SplashPage';
import AddressPage from './pages/AddressPage';
import ModePage from './pages/ModePage';
import PinSetupPage from './pages/PinSetupPage';
import PinSuccessPage from './pages/PinSuccessPage';
import ToastGuidePage from './pages/ToastGuidePage';
import MainPage from './pages/MainPage';
import DashboardPage from './pages/DashboardPage';
import ManagerRegisterPage from './pages/ManagerRegisterPage';
import ManagerDashboardPage from './pages/ManagerDashboardPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/address" element={<AddressPage />} />
      <Route path="/mode" element={<ModePage />} />
      <Route path="/pin" element={<PinSetupPage />} />
      <Route path="/pin-success" element={<PinSuccessPage />} />
      <Route path="/toast-guide" element={<ToastGuidePage />} />
      <Route path="/main" element={<MainPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/manager-register" element={<ManagerRegisterPage />} />
      <Route path="/manager-dashboard" element={<ManagerDashboardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
