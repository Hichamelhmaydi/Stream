import React from 'react';
import { useVideos } from '../hooks/useVideos';
import VideoGrid from '../components/Video/VideoGrid';
import FilterBar from '../components/Common/FilterBar';
import SearchBar from '../components/Common/SearchBar';
import LoadingSpinner from '../components/Common/LoadingSpinner';

const CatalogPage: React.FC = () => {
  const {
    videos,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    selectedType,
    setSelectedType,
    selectedGenre,
    setSelectedGenre,
    sortBy,
    setSortBy,
    getGenres
  } = useVideos();

  const genres = getGenres();

  if (loading && videos.length === 0) {
    return <LoadingSpinner />;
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
    <div className="catalog-page">
      <div className="container">
        <div className="page-header">
          <h1>Catalogue Complet</h1>
          <p>Découvrez tous nos films et séries</p>
        </div>

        <div className="catalog-controls">
          <div className="search-section">
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
          </div>
          
          <FilterBar
            selectedCategory={selectedGenre}
            selectedType={selectedType}
            sortBy={sortBy}
            onCategoryChange={setSelectedGenre}
            onTypeChange={setSelectedType}
            onSortChange={setSortBy}
            genres={genres}
          />
        </div>

        <div className="results-info">
          <p>{videos.length} résultat{videos.length !== 1 ? 's' : ''} trouvé{videos.length !== 1 ? 's' : ''}</p>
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
    </div>
  );
};

export default CatalogPage;