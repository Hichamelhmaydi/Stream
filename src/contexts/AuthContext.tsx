import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { User, AuthContextType, WatchHistory } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useLocalStorage<User | null>('current_user', null);
  const [users, setUsers] = useLocalStorage<User[]>('streaming_users', []);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(!!currentUser);
  }, [currentUser]);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  }, [users, setCurrentUser]);

  const register = useCallback(async (username: string, email: string, password: string): Promise<boolean> => {
    const userExists = users.some(u => u.email === email);
    if (userExists) {
      return false;
    }

    const newUser: User = {
      id: Date.now().toString(),
      username,
      email,
      password,
      createdAt: new Date(),
      watchlist: [],
      watchHistory: [],
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return true;
  }, [users, setUsers, setCurrentUser]);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, [setCurrentUser]);

  const addToWatchlist = useCallback((videoId: number) => {
    if (!currentUser) return;
    
    const updatedUser = {
      ...currentUser,
      watchlist: currentUser.watchlist.includes(videoId.toString()) 
        ? currentUser.watchlist 
        : [...currentUser.watchlist, videoId.toString()],
    };
    
    setCurrentUser(updatedUser);
    
    const updatedUsers = users.map(u => 
      u.id === updatedUser.id ? updatedUser : u
    );
    setUsers(updatedUsers);
  }, [currentUser, users, setCurrentUser, setUsers]);

  const removeFromWatchlist = useCallback((videoId: number) => {
    if (!currentUser) return;
    
    const updatedUser = {
      ...currentUser,
      watchlist: currentUser.watchlist.filter(id => id !== videoId.toString()),
    };
    
    setCurrentUser(updatedUser);
    
    const updatedUsers = users.map(u => 
      u.id === updatedUser.id ? updatedUser : u
    );
    setUsers(updatedUsers);
  }, [currentUser, users, setCurrentUser, setUsers]);

  const isInWatchlist = useCallback((videoId: number): boolean => {
    if (!currentUser) return false;
    return currentUser.watchlist.includes(videoId.toString());
  }, [currentUser]);

  const addToHistory = useCallback((videoId: number, progressTime: number, completed: boolean = false) => {
    if (!currentUser) return;
    
    const newHistory: WatchHistory = {
      videoId,
      watchedAt: new Date(),
      progressTime,
      completed,
    };

    const updatedUser = {
      ...currentUser,
      watchHistory: [...currentUser.watchHistory, newHistory],
    };
    
    setCurrentUser(updatedUser);
    
    const updatedUsers = users.map(u => 
      u.id === updatedUser.id ? updatedUser : u
    );
    setUsers(updatedUsers);
  }, [currentUser, users, setCurrentUser, setUsers]);

  const getWatchHistory = useCallback((): WatchHistory[] => {
    if (!currentUser) return [];
    return currentUser.watchHistory;
  }, [currentUser]);

  const value: AuthContextType = {
    user: currentUser,
    login,
    register,
    logout,
    isAuthenticated,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    addToHistory,
    getWatchHistory,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};