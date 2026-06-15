import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function AnalyticsCard({ title, value }) {
    return (_jsxs("div", { style: {
            border: '1px solid #ddd',
            borderRadius: 8,
            padding: 16,
            marginBottom: 12
        }, children: [_jsx("h3", { children: title }), _jsx("strong", { children: value })] }));
}
