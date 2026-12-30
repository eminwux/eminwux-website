import React from 'react';
import { youtubeThumbnailCandidates } from '../utils/videoThumbnails';

export default function VideoThumbnail({ video }) {
  const [src, ...fallbacks] = youtubeThumbnailCandidates(video);

  return (
    <img suppressHydrationWarning src={src} alt="" width={480} height={270} loading="lazy" decoding="async"
      data-thumbnail-fallbacks={fallbacks.length ? JSON.stringify(fallbacks) : undefined} />
  );
}
