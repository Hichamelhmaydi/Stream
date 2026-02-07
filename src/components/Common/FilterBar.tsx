import React from 'react';
import { VideoType } from '../../types';

interface FilterBarProps {
  selectedCategory: string;
  selectedType: VideoType | 'all';
  sortBy: 'popularity' | 'rating' | 'release_date';
  onCategoryChange: (category: string) => void;
  onTypeChange: (type: VideoType | 'all') => void;
  onSortChange: (sort: 'popularity' | 'rating' | 'release_date') => void;
  genres: string[];
}

const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  selectedType,
  sortBy,
  onCategoryChange,
  onTypeChange,
  onSortChange,
  genres
}) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="type">Type:</label>
        <select
          id="type"
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value as VideoType | 'all')}
        >
          <option value="all">Tous les types</option>
          <option value="movie">Films</option>
          <option value="tv">Séries</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="genre">Genre:</label>
        <select
          id="genre"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">Tous les genres</option>
          {genres.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort">Trier par:</label>
        <select
          id="sort"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as 'popularity' | 'rating' | 'release_date')}
        >
          <option value="popularity">Popularité</option>
          <option value="rating">Note</option>
          <option value="release_date">Date de sortie</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;