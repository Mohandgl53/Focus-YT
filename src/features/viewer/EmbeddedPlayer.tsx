interface Props {
  videoId: string;
}

export default function EmbeddedPlayer({ videoId }: Props) {
  return (
    <iframe
      width="100%"
      height="600"
      src={`https://www.youtube.com/embed/${videoId}`}
      title="Focus Player"
      allowFullScreen
    />
  );
}
