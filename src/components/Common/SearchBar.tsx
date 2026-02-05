import React, { useState, useEffect } from 'react';
import type{ Video } from '../../types';
import './SearchBar.css';

interface SearchBarProps {
  videos: Video[];
  onSearch: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ videos, onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<Video[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = videos.filter(video =>
        video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.category.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchTerm, videos]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (video: Video) => {
    setSearchTerm(video.title);
    onSearch(video.title);
    setShowSuggestions(false);
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Rechercher un film, série..."
          className="search-input"
        />
        <button type="submit" className="search-button">
          🔍
        </button>
      </form>
      
      {showSuggestions && suggestions.length > 0 && (
        <div className="suggestions-dropdown">
          {suggestions.map(video => (
            <div
              key={video.id}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(video)}
            >
              <img src={video.thumbnailUrl} alt={video.title} className="suggestion-thumbnail" />
              <div className="suggestion-info">
                <div className="suggestion-title">{video.title}</div>
                <div className="suggestion-meta">
                  <span>{video.type}</span>
                  <span>{video.releaseYear}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;