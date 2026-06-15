import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import FocusViewerPage from './pages/FocusViewerPage';
export default function App() {
    return (_jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(DashboardPage, {}) }), _jsx(Route, { path: "/viewer", element: _jsx(FocusViewerPage, {}) })] }));
}
