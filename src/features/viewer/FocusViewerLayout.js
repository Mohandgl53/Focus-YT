import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import EmbeddedPlayer from './EmbeddedPlayer';
export default function FocusViewerLayout() {
    const demoVideo = 'dQw4w9WgXcQ';
    return (_jsxs("div", { style: { padding: 24 }, children: [_jsx("h1", { children: "Focus Viewer" }), _jsx(EmbeddedPlayer, { videoId: demoVideo })] }));
}
