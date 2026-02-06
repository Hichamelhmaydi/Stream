export type User = {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: Date;
  watchlist: string[]; 
  watchHistory: WatchHistory[];
};

export type VideoType = 'movie' | 'tv' | 'documentary';

export type Video = {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
  backdropUrl: string;
  trailerUrl: string | null;
  duration: number;
  releaseYear: number;
  type: VideoType;
  genres: string[];
  rating: number;
  director: string;
  cast: string[];
  voteCount: number;
};

export type WatchHistory = {
  videoId: number;
  watchedAt: Date;
  progressTime: number;
  completed: boolean;
};

export type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  addToWatchlist: (videoId: number) => void;
  removeFromWatchlist: (videoId: number) => void;
  isInWatchlist: (videoId: number) => boolean;
  addToHistory: (videoId: number, progressTime: number, completed: boolean) => void;
  getWatchHistory: () => WatchHistory[];
};