import { Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import FocusViewerPage from './pages/FocusViewerPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/viewer" element={<FocusViewerPage />} />
    </Routes>
  );
}
