import React, { useState, useEffect } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onChange(inputValue);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [inputValue, onChange]);

  return (
    <div className="search-container">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Rechercher un film, série, documentaire..."
        className="search-input"
      />
    </div>
  );
};

export default SearchBar;