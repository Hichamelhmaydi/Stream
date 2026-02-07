import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useVideos } from '../hooks/useVideos';
import VideoPlayer from '../components/Video/VideoPlayer';
import VideoCard from '../components/Video/VideoCard';
import { Video } from '../types';
import { tmdbService } from '../api/tmdb';

const VideoPage: React.FC = () => {
  const { id, type } = useParams<{ id: string; type: string }>();
  const navigate = useNavigate();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist, addToHistory, isAuthenticated } = useAuth();
  const { videos, loadVideoDetails } = useVideos();
  
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [similarVideos, setSimilarVideos] = useState<Video[]>([]);
  const [userRating, setUserRating] = useState(0);

  useEffect(() => {
    const loadVideo = async () => {
      if (!id || !type) {
        navigate('/');
        return;
      }

      setLoading(true);
      try {
        const videoDetails = await loadVideoDetails(parseInt(id), type as any);
        if (videoDetails) {
          setVideo(videoDetails);
          
          const similar = videos
            .filter(v => v.id !== videoDetails.id && v.genres.some(g => videoDetails.genres.includes(g)))
            .slice(0, 4);
          setSimilarVideos(similar);

          if (isAuthenticated) {
            addToHistory(videoDetails.id, 0, false);
          }
        } else {
          navigate('/');
        }
      } catch (error) {
        console.error('Error loading video:', error);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    loadVideo();
  }, [id, type, navigate, loadVideoDetails, videos, addToHistory, isAuthenticated]);

  const handleWatchlistClick = () => {
    if (!video || !isAuthenticated) {
      alert('Veuillez vous connecter pour gérer votre liste');
      return;
    }

    if (isInWatchlist(video.id)) {
      removeFromWatchlist(video.id);
    } else {
      addToWatchlist(video.id);
    }
  };

  const handleRating = (rating: number) => {
    if (!isAuthenticated) {
      alert('Veuillez vous connecter pour noter');
      return;
    }
    setUserRating(rating);
    console.log(`Note attribuée: ${rating}/10`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Chargement de la vidéo...</p>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="error-container">
        <h2>Vidéo non trouvée</h2>
        <button onClick={() => navigate('/')}>Retour à l'accueil</button>
      </div>
    );
  }

  return (
    <div className="video-page">
      <section className="video-hero">
        {video.trailerUrl ? (
          <VideoPlayer url={video.trailerUrl} />
        ) : (
          <div className="video-hero-image">
            <img src={video.backdropUrl} alt={video.title} />
          </div>
        )}
      </section>

      <section className="video-info-section">
        <div className="container">
          <div className="video-header">
            <h1 className="video-title">{video.title}</h1>
            <div className="video-meta">
              <span className="video-year">{video.releaseYear}</span>
              <span className="video-rating">⭐ {video.rating.toFixed(1)}/10</span>
              <span className="video-duration">{video.duration} min</span>
              <span className="video-type">
                {video.type === 'movie' ? '🎬 Film' : '📺 Série'}
              </span>
            </div>
          </div>

          <div className="video-actions">
            <button
              onClick={handleWatchlistClick}
              className={`btn ${isInWatchlist(video.id) ? 'btn-secondary' : 'btn-primary'}`}
            >
              {isInWatchlist(video.id) ? 'Retirer de ma liste' : 'Ajouter à ma liste'}
            </button>
            
            <div className="rating-widget">
              <h4>Votre note:</h4>
              <div className="stars">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRating(star)}
                    className={`star ${star <= userRating ? 'active' : ''}`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <span className="current-rating">{userRating}/10</span>
            </div>
          </div>

          <div className="video-details-grid">
            <div className="video-description">
              <h3>Synopsis</h3>
              <p>{video.description}</p>
            </div>

            <div className="video-cast">
              <h3>Distribution</h3>
              <div className="cast-list">
                {video.cast.map((actor, index) => (
                  <div key={index} className="cast-member">
                    {actor}
                  </div>
                ))}
              </div>
            </div>

            <div className="video-genres">
              <h3>Genres</h3>
              <div className="genres-list">
                {video.genres.map((genre, index) => (
                  <span key={index} className="genre-tag">
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            <div className="video-director">
              <h3>Réalisateur</h3>
              <p>{video.director}</p>
            </div>
          </div>
        </div>
      </section>

      {similarVideos.length > 0 && (
        <section className="similar-videos-section">
          <div className="container">
            <h2>Contenus similaires</h2>
            <div className="similar-videos-grid">
              {similarVideos.map(similarVideo => (
                <VideoCard key={similarVideo.id} video={similarVideo} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default VideoPage;