import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export default function DashboardPage() {
    const [mode, setMode] = useState('study');
    return (_jsxs("div", { style: { padding: 24 }, children: [_jsx("h1", { children: "YouTube Focus Dashboard" }), _jsx("h2", { children: "Learning Mode" }), _jsxs("select", { value: mode, onChange: (e) => setMode(e.target.value), children: [_jsx("option", { value: "study", children: "Study Mode" }), _jsx("option", { value: "research", children: "Research Mode" }), _jsx("option", { value: "ultra", children: "Ultra Focus Mode" })] }), _jsx("h2", { children: "Analytics Preview" }), _jsxs("ul", { children: [_jsx("li", { children: "Videos Completed: 0" }), _jsx("li", { children: "Focus Score: 0" }), _jsx("li", { children: "Current Streak: 0" })] })] }));
}
