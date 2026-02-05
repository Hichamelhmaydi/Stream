import React from 'react';
import { Link } from 'react-router-dom';
import VideoGrid from '../components/Video/VideoGrid';
import SearchBar from '../components/Common/SearchBar';
import FilterBar from '../components/Common/FilterBar';
import { useVideos } from '../hooks/useVideos';
import { useAuth } from '../hooks/useAuth';
import './HomePage.css';

const HomePage: React.FC = () => {
  const {
    videos,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedType,
    setSelectedType,
    sortBy,
    setSortBy,
    allVideos
  } = useVideos();

  const { isAuthenticated } = useAuth();

  const featuredVideos = allVideos
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 3);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Bienvenue sur StreamFlix</h1>
          <p>Découvrez des milliers de films, séries et documentaires</p>
          {!isAuthenticated && (
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-large">
                Commencer gratuitement
              </Link>
              <Link to="/login" className="btn btn-outline btn-large">
                Se connecter
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="featured-section">
        <h2>Contenu populaire</h2>
        <div className="featured-videos">
          {featuredVideos.map(video => (
            <div key={video.id} className="featured-video">
              <Link to={`/video/${video.id}`}>
                <img src={video.thumbnailUrl} alt={video.title} />
                <div className="featured-overlay">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="catalog-section">
        <div className="section-header">
          <h2>Catalogue complet</h2>
          <div className="controls">
            <SearchBar videos={allVideos} onSearch={setSearchTerm} />
          </div>
        </div>

        <FilterBar
          selectedCategory={selectedCategory}
          selectedType={selectedType}
          sortBy={sortBy}
          onCategoryChange={setSelectedCategory}
          onTypeChange={setSelectedType}
          onSortChange={setSortBy}
        />

        <VideoGrid videos={videos} />

        {videos.length === 0 && (
          <div className="no-results">
            <p>Aucun résultat trouvé pour "{searchTerm}"</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
                setSelectedType('');
              }}
              className="btn btn-primary"
            >
              Réinitialiser la recherche
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;