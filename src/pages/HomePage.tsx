import React, { useEffect, useState } from 'react';
import VideoGrid from '../components/Video/VideoGrid';
import SearchBar from '../components/Common/SearchBar';
import { useVideos } from '../hooks/useVideos';
import { tmdbService, TMDBMovie, TMDBTVShow } from '../api/tmdb';
import { Video } from '../types';
import { useNavigate } from 'react-router-dom'; 

const HomePage: React.FC = () => {
  const { videos, loading, error, searchTerm, setSearchTerm } = useVideos();
  const [featuredVideo, setFeaturedVideo] = useState<Video | null>(null);
  const navigate = useNavigate(); 

  useEffect(() => {
    const loadFeaturedVideo = async () => {
      try {
        const movies = await tmdbService.getPopularMovies(1);
        if (movies.length > 0) {
          const movie = movies[0];
          setFeaturedVideo({
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            thumbnailUrl: tmdbService.getImageUrl(movie.backdrop_path, 'w1280'),
            backdropUrl: tmdbService.getImageUrl(movie.backdrop_path, 'w1280'),
            trailerUrl: tmdbService.getTrailerUrl(movie.videos?.results || []),
            duration: movie.runtime || 120,
            releaseYear: new Date(movie.release_date).getFullYear(),
            type: 'movie',
            genres: movie.genres?.map(g => g.name) || [],
            rating: movie.vote_average,
            director: movie.credits?.crew.find(c => c.job === 'Director')?.name || 'Inconnu',
            cast: movie.credits?.cast.slice(0, 5).map(c => c.name) || [],
            voteCount: movie.vote_count,
          });
        }
      } catch (err) {
        console.error('Error loading featured video:', err);
      }
    };

    loadFeaturedVideo();
  }, []);

  const handleWatchTrailer = () => {
    if (featuredVideo) {
      navigate(`/video/${featuredVideo.type}/${featuredVideo.id}`);
    }
  };

  const handleAddToList = () => {
    if (featuredVideo) {
      alert(`"${featuredVideo.title}" ajouté à votre liste!`);
    }
  };

  if (loading && videos.length === 0) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Chargement des vidéos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Erreur</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Réessayer</button>
      </div>
    );
  }

  return (
    <div className="home-page">
      {featuredVideo && !searchTerm && (
        <section className="hero-section">
          <div 
            className="hero-background"
            style={{ backgroundImage: `url(${featuredVideo.backdropUrl})` }}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <h1 className="hero-title">{featuredVideo.title}</h1>
                <p className="hero-description">
                  {featuredVideo.description.substring(0, 150)}...
                </p>
                <div className="hero-actions">
                  <button 
                    className="btn btn-primary btn-large"
                    onClick={handleWatchTrailer} 
                  >
                    ▶ Regarder
                  </button>
                  <button 
                    className="btn btn-outline btn-large"
                    onClick={handleAddToList} 
                  >
                    + Ma liste
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="search-section">
        <div className="container">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>
      </section>

      <section className="videos-section">
        <div className="container">
          <div className="section-header">
            <h2>
              {searchTerm 
                ? `Résultats pour "${searchTerm}"` 
                : 'Populaire sur StreamFlix'}
            </h2>
            {videos.length > 0 && (
              <p className="results-count">{videos.length} résultat(s)</p>
            )}
          </div>
          
          {videos.length > 0 ? (
            <VideoGrid videos={videos} />
          ) : (
            <div className="no-results">
              <h3>Aucun résultat trouvé</h3>
              <p>Essayez de modifier vos critères de recherche</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;