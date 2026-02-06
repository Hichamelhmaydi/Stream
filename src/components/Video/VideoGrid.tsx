import React from 'react';
import type{ Video } from '../../types';
import VideoCard from './VideoCard';
import { useWatchlist } from '../../hooks/useWatchlist';

interface VideoGridProps {
  videos: Video[];
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos }) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  return (
    <div className="video-grid">
      {videos.map(video => (
        <VideoCard
          key={video.id}
          video={video}
          showActions={true}
          onAddToWatchlist={addToWatchlist}
          onRemoveFromWatchlist={removeFromWatchlist}
          inWatchlist={isInWatchlist(video.id)}
        />
      ))}
    </div>
  );
};

export default VideoGrid;