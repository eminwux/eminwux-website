import React from 'react';
import { Play } from 'lucide-react';
import VideoThumbnail from '../VideoThumbnail';
import { HOME } from '../../constants/testIds';

export default function FeaturedVideoCard({ video }) {
  return (
    <a href={`/video/${video.id}/`} className="documentary-card focus-ring"
      data-testid={`${HOME.videoCard}-${video.id}`} data-analytics="youtube_video_click" data-video-id={video.id}>
      <div className="thumb" aria-hidden="true">
        <VideoThumbnail video={video} />
        <span className="documentary-play"><Play size={16} fill="currentColor" /></span>
        {video.duration && <span className="documentary-duration">{video.duration}</span>}
      </div>
      <h3 lang={video.lang}>{video.title}</h3>
      <span className="documentary-language" lang={video.lang}>{video.lang === 'es' ? 'Español' : 'English'}</span>
    </a>
  );
}
