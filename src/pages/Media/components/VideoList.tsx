import { useState } from 'react';
import type { Video } from '../../../types';

/** YouTube loads only after the visitor presses play. */
function Player({ youtubeId, title }: Video) {
  const [playing, setPlaying] = useState(false);
  return playing ? (
    <iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`} title={title} allow="autoplay; fullscreen" />
  ) : (
    <button type="button" onClick={() => setPlaying(true)}>Play video: {title}</button>
  );
}

export default function VideoList({ videos }: { videos: Video[] }) {
  return <ul className="videos">{videos.map((video) => <li key={video.youtubeId}><Player {...video} /></li>)}</ul>;
}
