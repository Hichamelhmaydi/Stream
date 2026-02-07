import React from 'react';
import { Video } from '../../types';
import VideoCard from './VideoCard';

interface VideoGridProps {
  videos: Video[];
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos }) => {
  return (
    <div className="video-grid">
      {videos.map(video => (
        <VideoCard key={`${video.type}-${video.id}`} video={video} />
      ))}
    </div>
  );
};

export default VideoGrid;