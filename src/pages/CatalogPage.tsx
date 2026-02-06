import React from 'react';
import VideoGrid from '../components/Video/VideoGrid';
import SearchBar from '../components/Common/SearchBar';
import FilterBar from '../components/Common/FilterBar';
import { useVideos } from '../hooks/useVideos';
import './CatalogPage.css';

const CatalogPage: React.FC = () => {
  const {
    videos,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedType,
    setSelectedType,
    sortBy,
    setSortBy,
    allVideos
  } = useVideos();

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1>Catalogue Complet</h1>
        <p>Découvrez tous nos films, séries et documentaires</p>
      </div>

      <div className="catalog-controls">
        <div className="search-container-full">
          <SearchBar videos={allVideos} onSearch={setSearchTerm} />
        </div>
        
        <FilterBar
          selectedCategory={selectedCategory}
          selectedType={selectedType}
          sortBy={sortBy}
          onCategoryChange={setSelectedCategory}
          onTypeChange={setSelectedType}
          onSortChange={setSortBy}
        />
      </div>

      <div className="catalog-info">
        <p>{videos.length} résultat{videos.length !== 1 ? 's' : ''} trouvé{videos.length !== 1 ? 's' : ''}</p>
      </div>

      <VideoGrid videos={videos} />

      {videos.length === 0 && (
        <div className="no-results">
          <h3>Aucun résultat trouvé</h3>
          <p>Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  );
};

export default CatalogPage;