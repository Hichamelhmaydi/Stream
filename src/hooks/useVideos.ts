import { useState, useEffect, useCallback } from 'react';
import { tmdbService, TMDBMovie, TMDBTVShow } from '../api/tmdb';
import { Video, VideoType } from '../types';

export const useVideos = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<VideoType | 'all'>('all');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popularity' | 'rating' | 'release_date'>('popularity');

  const convertMovieToVideo = (movie: TMDBMovie): Video => ({
    id: movie.id,
    title: movie.title,
    description: movie.overview,
    thumbnailUrl: tmdbService.getImageUrl(movie.poster_path, 'w500'),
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

  const convertTVShowToVideo = (tvShow: TMDBTVShow): Video => ({
    id: tvShow.id,
    title: tvShow.name,
    description: tvShow.overview,
    thumbnailUrl: tmdbService.getImageUrl(tvShow.poster_path, 'w500'),
    backdropUrl: tmdbService.getImageUrl(tvShow.backdrop_path, 'w1280'),
    trailerUrl: tmdbService.getTrailerUrl(tvShow.videos?.results || []),
    duration: tvShow.episode_run_time?.[0] || 45,
    releaseYear: new Date(tvShow.first_air_date).getFullYear(),
    type: 'tv',
    genres: tvShow.genres?.map(g => g.name) || [],
    rating: tvShow.vote_average,
    director: tvShow.credits?.crew.find(c => c.job === 'Creator')?.name || 'Inconnu',
    cast: tvShow.credits?.cast.slice(0, 5).map(c => c.name) || [],
    voteCount: tvShow.vote_count,
  });

  const loadPopularVideos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [movies, tvShows] = await Promise.all([
        tmdbService.getPopularMovies(1),
        tmdbService.getPopularTVShows(1),
      ]);

      const movieVideos = movies.map(convertMovieToVideo);
      const tvVideos = tvShows.map(convertTVShowToVideo);
      const allVideos = [...movieVideos, ...tvVideos];

      setVideos(allVideos);
    } catch (err) {
      setError('Erreur lors du chargement des vidéos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchVideos = useCallback(async (query: string) => {
    if (!query.trim()) {
      await loadPopularVideos();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const results = await tmdbService.searchMulti(query);
      
      const convertedVideos = results
        .filter((item: any) => item.media_type === 'movie' || item.media_type === 'tv')
        .map((item: any) => {
          if (item.media_type === 'movie') {
            return convertMovieToVideo(item as TMDBMovie);
          } else {
            return convertTVShowToVideo(item as TMDBTVShow);
          }
        });

      setVideos(convertedVideos);
    } catch (err) {
      setError('Erreur lors de la recherche');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [loadPopularVideos]);

  const loadVideoDetails = async (id: number, type: VideoType): Promise<Video | null> => {
    try {
      if (type === 'movie') {
        const movie = await tmdbService.getMovieDetails(id);
        return convertMovieToVideo(movie);
      } else {
        const tvShow = await tmdbService.getTVShowDetails(id);
        return convertTVShowToVideo(tvShow);
      }
    } catch (err) {
      console.error('Error loading video details:', err);
      return null;
    }
  };

  const filteredVideos = videos
    .filter(video => {
      if (selectedType !== 'all' && video.type !== selectedType) return false;
      if (selectedGenre !== 'all' && !video.genres.includes(selectedGenre)) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'release_date':
          return b.releaseYear - a.releaseYear;
        default: 
          return b.voteCount - a.voteCount;
      }
    });

  useEffect(() => {
    loadPopularVideos();
  }, [loadPopularVideos]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchVideos(searchTerm);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, searchVideos]);

  return {
    videos: filteredVideos,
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
    loadVideoDetails,
    getGenres: () => {
      const allGenres = videos.flatMap(v => v.genres);
      return Array.from(new Set(allGenres));
    },
  };
};