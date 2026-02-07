import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const IMAGE_URL = import.meta.env.VITE_TMDB_IMAGE_URL;

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'fr-FR',
  },
});

export interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  runtime?: number;
  genres?: { id: number; name: string }[];
  credits?: {
    cast: { name: string; character: string }[];
    crew: { name: string; job: string }[];
  };
  videos?: {
    results: {
      key: string;
      name: string;
      site: string;
      type: string;
    }[];
  };
}

export interface TMDBTVShow {
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  first_air_date: string;
  vote_average: number;
  vote_count: number;
  episode_run_time: number[];
  genres?: { id: number; name: string }[];
  credits?: {
    cast: { name: string; character: string }[];
    crew: { name: string; job: string }[];
  };
  videos?: {
    results: {
      key: string;
      name: string;
      site: string;
      type: string;
    }[];
  };
}

export const tmdbService = {
async getPopularMovies(page: number = 1): Promise<TMDBMovie[]> {
  const response = await tmdbApi.get('/movie/popular', {
    params: { page },
  });
  return response.data.results;
},


  async getPopularTVShows(page: number = 1) {
    const response = await tmdbApi.get('/tv/popular', {
      params: { page },
    });
    return response.data.results;
  },

  async getNowPlayingMovies(page: number = 1): Promise<TMDBMovie[]> {
    const response = await tmdbApi.get('/movie/now_playing', {
      params: { page },
    });
    return response.data.results;
  },

  async searchMulti(query: string, page: number = 1): Promise<any[]> {
    const response = await tmdbApi.get('/search/multi', {
      params: { query, page },
    });
    return response.data.results;
  },

  async getMovieDetails(id: number) {
    const response = await tmdbApi.get(`/movie/${id}`, {
      params: { append_to_response: 'credits,videos' },
    });
    return response.data;
  },

  async getTVShowDetails(id: number) {
    const response = await tmdbApi.get(`/tv/${id}`, {
      params: { append_to_response: 'credits,videos' },
    });
    return response.data;
  },

  async getMoviesByGenre(genreId: number, page: number = 1) {
    const response = await tmdbApi.get('/discover/movie', {
      params: { with_genres: genreId, page },
    });
    return response.data.results;
  },

  async getMovieGenres() {
    const response = await tmdbApi.get('/genre/movie/list');
    return response.data.genres;
  },

  async getTVGenres() {
    const response = await tmdbApi.get('/genre/tv/list');
    return response.data.genres;
  },

  getImageUrl(path: string, size: string = 'w500') {
    return path ? `${IMAGE_URL}/${size}${path}` : 'https://via.placeholder.com/500x750?text=No+Image';
  },

  getTrailerUrl(videos: any[]) {
    const trailer = videos?.find(v => v.site === 'YouTube' && v.type === 'Trailer');
    return trailer ? `https://www.youtube.com/embed/${trailer.key}` : null;
  },
};