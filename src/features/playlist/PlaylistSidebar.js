import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function PlaylistSidebar({ videos }) {
    return (_jsxs("div", { children: [_jsx("h2", { children: "Playlist" }), _jsx("ul", { children: videos.map(video => (_jsxs("li", { children: [video.position, ". ", video.title, " (", video.status, ")"] }, video.id))) })] }));
}
