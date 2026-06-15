import EmbeddedPlayer from './EmbeddedPlayer';

export default function FocusViewerLayout() {
  const demoVideo = 'dQw4w9WgXcQ';

  return (
    <div style={{ padding: 24 }}>
      <h1>Focus Viewer</h1>
      <EmbeddedPlayer videoId={demoVideo} />
    </div>
  );
}
