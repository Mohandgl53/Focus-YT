import { PlaylistVideo } from './types';

export default function PlaylistSidebar({
  videos
}: {
  videos: PlaylistVideo[];
}) {
  return (
    <div>
      <h2>Playlist</h2>
      <ul>
        {videos.map(video => (
          <li key={video.id}>
            {video.position}. {video.title} ({video.status})
          </li>
        ))}
      </ul>
    </div>
  );
}
