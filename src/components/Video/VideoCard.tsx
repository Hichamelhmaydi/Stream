import React from 'react';
import { Video } from '../../types';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist, isAuthenticated } = useAuth();
  const inWatchlist = isInWatchlist(video.id);

  const handleWatchlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      alert('Veuillez vous connecter pour ajouter à votre liste');
      return;
    }

    if (inWatchlist) {
      removeFromWatchlist(video.id);
    } else {
      addToWatchlist(video.id);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'movie': return '🎬';
      case 'tv': return '📺';
      case 'documentary': return '🎥';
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
      <Link to={`/video/${video.type}/${video.id}`} className="video-link">
        <div className="video-thumbnail">
          <img 
            src={video.thumbnailUrl} 
            alt={video.title}
            loading="lazy"
          />
          <div className="video-overlay">
            <span className="video-type">{getTypeIcon(video.type)}</span>
            <span className="video-duration">{formatDuration(video.duration)}</span>
          </div>
        </div>
        <div className="video-info">
          <h3 className="video-title">{video.title}</h3>
          <div className="video-meta">
            <span className="video-year">{video.releaseYear}</span>
            <span className="video-rating">⭐ {video.rating.toFixed(1)}</span>
          </div>
          <p className="video-genres">{video.genres.slice(0, 2).join(', ')}</p>
        </div>
      </Link>
      <div className="video-actions">
        <button
          onClick={handleWatchlistClick}
          className={`watchlist-btn ${inWatchlist ? 'in-watchlist' : ''}`}
          title={inWatchlist ? 'Retirer de ma liste' : 'Ajouter à ma liste'}
        >
          {inWatchlist ? '✓ Dans ma liste' : '+ Ma liste'}
        </button>
      </div>
    </div>
  );
};

export default VideoCard;