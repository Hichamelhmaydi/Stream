import React from 'react';
import type{ VideoType } from '../../types';
import { categories } from '../../data/mockData';
import './FilterBar.css';

interface FilterBarProps {
  selectedCategory: string;
  selectedType: VideoType | '';
  sortBy: 'recent' | 'rating' | 'popularity';
  onCategoryChange: (category: string) => void;
  onTypeChange: (type: VideoType | '') => void;
  onSortChange: (sort: 'recent' | 'rating' | 'popularity') => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  selectedType,
  sortBy,
  onCategoryChange,
  onTypeChange,
  onSortChange
}) => {
  const videoTypes: Array<{ value: VideoType | '', label: string }> = [
    { value: '', label: 'Tous les types' },
    { value: 'FILM', label: 'Films' },
    { value: 'SERIE', label: 'Séries' },
    { value: 'DOCUMENTAIRE', label: 'Documentaires' }
  ];

  const sortOptions: Array<{ value: 'recent' | 'rating' | 'popularity', label: string }> = [
    { value: 'recent', label: 'Plus récents' },
    { value: 'rating', label: 'Mieux notés' },
    { value: 'popularity', label: 'Plus populaires' }
  ];

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="category-filter">Catégorie:</label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="filter-select"
        >
          <option value="">Toutes les catégories</option>
          {categories.map(category => (
            <option key={category.id} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="type-filter">Type:</label>
        <select
          id="type-filter"
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value as VideoType | '')}
          className="filter-select"
        >
          {videoTypes.map(type => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-filter">Trier par:</label>
        <select
          id="sort-filter"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as 'recent' | 'rating' | 'popularity')}
          className="filter-select"
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={() => {
          onCategoryChange('');
          onTypeChange('');
          onSortChange('recent');
        }}
        className="btn btn-outline"
      >
        Réinitialiser
      </button>
    </div>
  );
};

export default FilterBar;