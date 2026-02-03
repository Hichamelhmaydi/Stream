export type User = {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: Date;
};

export type VideoType = 'FILM' | 'SERIE' | 'DOCUMENTAIRE';

export type Video = {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  trailerUrl: string;
  duration: number; 
  releaseYear: number;
  type: VideoType;
  category: string;
  rating: number;
  director: string;
  cast: string[];
  views?: number;
};

export type Category = {
  id: string;
  name: string;
};

export type WatchlistItem = {
  id: string;
  userId: string;
  videoId: string;
  addedAt: Date;
  watched?: boolean;
};

export type WatchHistory = {
  id: string;
  userId: string;
  videoId: string;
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
};