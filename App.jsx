import { Routes, Route, Navigate } from 'react-router-dom';
import './assets/css/common.css';

import SplashPage from './pages/SplashPage';
import AddressPage from './pages/AddressPage';
import ModePage from './pages/ModePage';
import PinSetupPage from './pages/PinSetupPage';
import MainPage from './pages/MainPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/address" element={<AddressPage />} />
      <Route path="/mode" element={<ModePage />} />
      <Route path="/pin" element={<PinSetupPage />} />
      <Route path="/main" element={<MainPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
