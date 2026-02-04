import { useState, useMemo } from 'react';
import type { Video, VideoType } from '../types';
import { videos } from '../data/mockData';

export const useVideos = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedType, setSelectedType] = useState<VideoType | ''>('');
  const [sortBy, setSortBy] = useState<'recent' | 'rating' | 'popularity'>('recent');

  const filteredVideos = useMemo(() => {
    let filtered = [...videos];

    if (searchTerm) {
      filtered = filtered.filter(video =>
        video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.cast.some(actor => actor.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    if (selectedCategory) {
      filtered = filtered.filter(video => video.category === selectedCategory);
    }

    if (selectedType) {
      filtered = filtered.filter(video => video.type === selectedType);
    }

    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => b.releaseYear - a.releaseYear);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popularity':
        filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
    }

    return filtered;
  }, [searchTerm, selectedCategory, selectedType, sortBy]);

  const getVideoById = (id: string) => {
    return videos.find(video => video.id === id);
  };

  const getSimilarVideos = (video: Video, limit: number = 4) => {
    return videos
      .filter(v => v.id !== video.id && v.category === video.category)
      .slice(0, limit);
  };

  return {
    videos: filteredVideos,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedType,
    setSelectedType,
    sortBy,
    setSortBy,
    getVideoById,
    getSimilarVideos,
    allVideos: videos
  };
};