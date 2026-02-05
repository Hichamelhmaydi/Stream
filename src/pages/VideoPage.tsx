import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useVideos } from '../hooks/useVideos';
import { useWatchlist } from '../hooks/useWatchlist';
import { useAuth } from '../hooks/useAuth';
import VideoPlayer from '../components/Video/VideoPlayer';
import VideoCard from '../components/Video/VideoCard';
import './VideoPage.css';

const VideoPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getVideoById, getSimilarVideos } = useVideos();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist, addToHistory } = useWatchlist();
  const { isAuthenticated } = useAuth();
  const [rating, setRating] = useState<number>(0);
  const [userRating, setUserRating] = useState<number>(0);

  const video = id ? getVideoById(id) : null;

  useEffect(() => {
    if (!video) {
      navigate('/');
    }
  }, [video, navigate]);

  useEffect(() => {
    if (video && isAuthenticated) {
      addToHistory(video.id, 0, false);
    }
  }, [video, isAuthenticated, addToHistory]);

  if (!video) {
    return <div className="loading">Chargement...</div>;
  }

  const similarVideos = getSimilarVideos(video);

  const handleAddToWatchlist = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addToWatchlist(video.id);
  };

  const handleRemoveFromWatchlist = () => {
    removeFromWatchlist(video.id);
  };

  const handleRating = (newRating: number) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setUserRating(newRating);
    console.log(`User rated ${video.title}: ${newRating} stars`);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`;
  };

  return (
    <div className="video-page">
      <div className="video-container">
        <div className="video-player-section">
          <h1 className="video-title">{video.title}</h1>
          <VideoPlayer url={video.trailerUrl} />
        </div>

        <div className="video-info-section">
          <div className="video-meta">
            <div className="meta-item">
              <span className="meta-label">Année:</span>
              <span className="meta-value">{video.releaseYear}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Durée:</span>
              <span className="meta-value">{formatDuration(video.duration)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Type:</span>
              <span className="meta-value">{video.type}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Catégorie:</span>
              <span className="meta-value">{video.category}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Note:</span>
              <span className="meta-value rating">⭐ {video.rating.toFixed(1)}</span>
            </div>
          </div>

          <div className="video-description">
            <h3>Synopsis</h3>
            <p>{video.description}</p>
          </div>

          <div className="video-cast">
            <h3>Distribution</h3>
            <div className="cast-list">
              {video.cast.map((actor, index) => (
                <span key={index} className="cast-member">{actor}</span>
              ))}
            </div>
          </div>

          <div className="video-director">
            <h3>Réalisateur</h3>
            <p>{video.director}</p>
          </div>

          <div className="video-actions">
            {isInWatchlist(video.id) ? (
              <button
                onClick={handleRemoveFromWatchlist}
                className="btn btn-secondary"
              >
                Retirer de ma liste
              </button>
            ) : (
              <button
                onClick={handleAddToWatchlist}
                className="btn btn-primary"
              >
                Ajouter à ma liste
              </button>
            )}

            <div className="rating-section">
              <h4>Votre note:</h4>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRating(star)}
                    className={`star ${star <= userRating ? 'filled' : ''}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {similarVideos.length > 0 && (
          <div className="similar-videos">
            <h2>Contenus similaires</h2>
            <div className="similar-videos-grid">
              {similarVideos.map(similarVideo => (
                <VideoCard
                  key={similarVideo.id}
                  video={similarVideo}
                  showActions={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPage;