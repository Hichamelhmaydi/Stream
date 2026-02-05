import React from 'react';
import type { Video } from '../../types';
import { Link } from 'react-router-dom';
import './VideoCard.css';

interface VideoCardProps {
  video: Video;
  showActions?: boolean;
  onAddToWatchlist?: (videoId: string) => void;
  onRemoveFromWatchlist?: (videoId: string) => void;
  inWatchlist?: boolean;
}

const VideoCard: React.FC<VideoCardProps> = ({ 
  video, 
  showActions = true,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  inWatchlist = false
}) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'FILM': return '🎬';
      case 'SERIE': return '📺';
      case 'DOCUMENTAIRE': return '🎥';
      default: return '';
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <div className="video-card">
      <Link to={`/video/${video.id}`} className="video-link">
        <div className="video-thumbnail">
          <img src={video.thumbnailUrl} alt={video.title} />
          <div className="video-overlay">
            <span className="video-duration">{formatDuration(video.duration)}</span>
            <span className="video-type">{getTypeIcon(video.type)}</span>
          </div>
        </div>
        <div className="video-info">
          <h3 className="video-title">{video.title}</h3>
          <div className="video-meta">
            <span className="video-year">{video.releaseYear}</span>
            <span className="video-rating">⭐ {video.rating.toFixed(1)}</span>
          </div>
          <p className="video-category">{video.category}</p>
        </div>
      </Link>
      
      {showActions && onAddToWatchlist && onRemoveFromWatchlist && (
        <div className="video-actions">
          {inWatchlist ? (
            <button 
              onClick={() => onRemoveFromWatchlist(video.id)}
              className="btn btn-secondary"
            >
              Retirer de ma liste
            </button>
          ) : (
            <button 
              onClick={() => onAddToWatchlist(video.id)}
              className="btn btn-primary"
            >
              Ajouter à ma liste
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default VideoCard;