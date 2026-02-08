import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import VideoPlayer from '../components/Video/VideoPlayer';
import VideoCard from '../components/Video/VideoCard';
import { Video, VideoType } from '../types';
import { tmdbService, TMDBMovie, TMDBTVShow } from '../api/tmdb';

const VideoPage: React.FC = () => {
  const { id, type } = useParams<{ id: string; type: string }>();
  const navigate = useNavigate();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist, addToHistory, isAuthenticated } = useAuth();
  
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [similarVideos, setSimilarVideos] = useState<Video[]>([]);
  const [userRating, setUserRating] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const isHistoryAdded = useRef(false);

  useEffect(() => {
    const loadVideo = async () => {
      if (!id || !type) {
        navigate('/');
        return;
      }

      setLoading(true);
      setError(null);
      isHistoryAdded.current = false; 
      
      try {
        console.log(`Chargement des détails pour ID: ${id}, Type: ${type}`);
        
        let videoData: Video;
        if (type === 'movie') {
          const movie: TMDBMovie = await tmdbService.getMovieDetails(parseInt(id));
          videoData = {
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            thumbnailUrl: tmdbService.getImageUrl(movie.poster_path, 'w500'),
            backdropUrl: tmdbService.getImageUrl(movie.backdrop_path, 'w1280'),
            trailerUrl: tmdbService.getTrailerUrl(movie.videos?.results || []),
            duration: movie.runtime || 120,
            releaseYear: new Date(movie.release_date).getFullYear(),
            type: 'movie' as VideoType,
            genres: movie.genres?.map((g: { id: number; name: string }) => g.name) || [],
            rating: movie.vote_average,
            director: movie.credits?.crew.find((c: { job: string; name: string }) => c.job === 'Director')?.name || 'Inconnu',
            cast: movie.credits?.cast.slice(0, 5).map((c: { name: string }) => c.name) || [],
            voteCount: movie.vote_count,
          };
        } else if (type === 'tv') {
          const tvShow: TMDBTVShow = await tmdbService.getTVShowDetails(parseInt(id));
          videoData = {
            id: tvShow.id,
            title: tvShow.name,
            description: tvShow.overview,
            thumbnailUrl: tmdbService.getImageUrl(tvShow.poster_path, 'w500'),
            backdropUrl: tmdbService.getImageUrl(tvShow.backdrop_path, 'w1280'),
            trailerUrl: tmdbService.getTrailerUrl(tvShow.videos?.results || []),
            duration: tvShow.episode_run_time?.[0] || 45,
            releaseYear: new Date(tvShow.first_air_date).getFullYear(),
            type: 'tv' as VideoType,
            genres: tvShow.genres?.map((g: { id: number; name: string }) => g.name) || [],
            rating: tvShow.vote_average,
            director: tvShow.credits?.crew.find((c: { job: string; name: string }) => c.job === 'Creator')?.name || 'Inconnu',
            cast: tvShow.credits?.cast.slice(0, 5).map((c: { name: string }) => c.name) || [],
            voteCount: tvShow.vote_count,
          };
        } else {
          throw new Error('Type de vidéo non supporté');
        }

        setVideo(videoData);
        
        try {
          const similarResults = await tmdbService.searchMulti(videoData.title.split(' ')[0], 1);
          const similar: Video[] = similarResults
            .filter((item: any) => item.id !== videoData.id)
            .slice(0, 4)
            .map((item: any) => {
              const videoType: VideoType = item.media_type === 'movie' ? 'movie' : 'tv';
              
              return {
                id: item.id,
                title: item.title || item.name,
                description: item.overview,
                thumbnailUrl: tmdbService.getImageUrl(item.poster_path, 'w500'),
                backdropUrl: tmdbService.getImageUrl(item.backdrop_path, 'w1280'),
                trailerUrl: null,
                duration: 120,
                releaseYear: item.release_date 
                  ? new Date(item.release_date).getFullYear() 
                  : item.first_air_date 
                    ? new Date(item.first_air_date).getFullYear() 
                    : 2024,
                type: videoType,
                genres: item.genre_ids ? [] : [],
                rating: item.vote_average,
                director: 'Inconnu',
                cast: [],
                voteCount: item.vote_count,
              };
            });
          setSimilarVideos(similar);
        } catch (err) {
          console.error('Erreur lors du chargement des vidéos similaires:', err);
        }
      } catch (err) {
        console.error('Erreur détaillée:', err);
        setError('Impossible de charger la vidéo. Vérifiez votre connexion internet.');
      } finally {
        setLoading(false);
      }
    };

    loadVideo();
  }, [id, type, navigate]);

  useEffect(() => {
    if (video && isAuthenticated && !isHistoryAdded.current) {
      console.log('Ajout à l\'historique pour l\'utilisateur authentifié');
      addToHistory(video.id, 0, false);
      isHistoryAdded.current = true;
    }
  }, [video, isAuthenticated, addToHistory]);

  const handleWatchlistClick = () => {
    if (!video || !isAuthenticated) {
      alert('Veuillez vous connecter pour gérer votre liste');
      return;
    }

    if (isInWatchlist(video.id)) {
      removeFromWatchlist(video.id);
      alert(`${video.title} retiré de votre liste`);
    } else {
      addToWatchlist(video.id);
      alert(`${video.title} ajouté à votre liste`);
    }
  };

  const handleRating = (rating: number) => {
    if (!isAuthenticated) {
      alert('Veuillez vous connecter pour noter');
      return;
    }
    setUserRating(rating);
    alert(`Merci pour votre note de ${rating}/10!`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Chargement de la vidéo...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Erreur</h2>
        <p>{error}</p>
        <button onClick={() => navigate('/')}>Retour à l'accueil</button>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="error-container">
        <h2>Vidéo non trouvée</h2>
        <p>La vidéo que vous cherchez n'existe pas ou a été supprimée.</p>
        <button onClick={() => navigate('/')}>Retour à l'accueil</button>
      </div>
    );
  }

  return (
    <div className="video-page">
      <section className="video-hero">
        {video.trailerUrl ? (
          <div className="video-player-container">
            <VideoPlayer url={video.trailerUrl} />
          </div>
        ) : (
          <div className="video-hero-image">
            <img src={video.backdropUrl} alt={video.title} />
            <div className="no-trailer-message">
              <p>Aucune bande-annonce disponible</p>
            </div>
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
              {isInWatchlist(video.id) ? '✓ Dans ma liste' : '+ Ma liste'}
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
              <p>{video.description || 'Aucune description disponible.'}</p>
            </div>

            <div className="video-cast">
              <h3>Distribution</h3>
              <div className="cast-list">
                {video.cast && video.cast.length > 0 ? (
                  video.cast.map((actor, index) => (
                    <div key={index} className="cast-member">
                      {actor}
                    </div>
                  ))
                ) : (
                  <p>Informations non disponibles</p>
                )}
              </div>
            </div>

            <div className="video-genres">
              <h3>Genres</h3>
              <div className="genres-list">
                {video.genres && video.genres.length > 0 ? (
                  video.genres.map((genre, index) => (
                    <span key={index} className="genre-tag">
                      {genre}
                    </span>
                  ))
                ) : (
                  <p>Aucun genre spécifié</p>
                )}
              </div>
            </div>

            <div className="video-director">
              <h3>{video.type === 'movie' ? 'Réalisateur' : 'Créateur'}</h3>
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
                <div key={similarVideo.id} className="similar-video-card">
                  <VideoCard video={similarVideo} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default VideoPage;