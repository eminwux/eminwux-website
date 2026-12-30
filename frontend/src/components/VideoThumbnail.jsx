import React, { useEffect, useRef, useState } from 'react';
import { youtubeThumbnailCandidates } from '../utils/videoThumbnails';

export default function VideoThumbnail({ video }) {
  const candidates = youtubeThumbnailCandidates(video);
  const [index, setIndex] = useState(0);
  const [loadedSrc, setLoadedSrc] = useState('');
  const image = useRef(null);
  const src = candidates[index];
  const advance = () => setIndex((current) => Math.min(current + 1, candidates.length - 1));

  useEffect(() => {
    // The first thumbnail can finish loading before Astro hydrates the card.
    const element = image.current;
    if (!element?.complete) return;
    if (element.naturalWidth) {
      setLoadedSrc(src);
    } else {
      setIndex((current) => Math.min(current + 1, candidates.length - 1));
    }
  }, [src, candidates.length]);

  return (
    <img ref={image} src={src} alt="" width={480} height={270} loading="lazy" decoding="async"
      className={loadedSrc === src ? 'thumbnail-loaded' : undefined}
      onLoad={() => setLoadedSrc(src)} onError={advance} />
  );
}
