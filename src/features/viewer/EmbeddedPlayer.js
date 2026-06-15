import { jsx as _jsx } from "react/jsx-runtime";
export default function EmbeddedPlayer({ videoId }) {
    return (_jsx("iframe", { width: "100%", height: "600", src: `https://www.youtube.com/embed/${videoId}`, title: "Focus Player", allowFullScreen: true }));
}
