import { useLocalStorage } from './useLocalStorage';
import type { WatchlistItem, WatchHistory } from '../types';
import { useAuth } from './useAuth';

export const useWatchlist = () => {
  const { user } = useAuth();
  const [watchlist, setWatchlist] = useLocalStorage<WatchlistItem[]>('watchlist', []);
  const [history, setHistory] = useLocalStorage<WatchHistory[]>('watch_history', []);

  const addToWatchlist = (videoId: string) => {
    if (!user) return false;

    const exists = watchlist.some(item => 
      item.userId === user.id && item.videoId === videoId
    );

    if (!exists) {
      const newItem: WatchlistItem = {
        id: Date.now().toString(),
        userId: user.id,
        videoId,
        addedAt: new Date(),
        watched: false
      };
      setWatchlist([...watchlist, newItem]);
      return true;
    }
    return false;
  };

  const removeFromWatchlist = (videoId: string) => {
    if (!user) return;
    const updated = watchlist.filter(item => 
      !(item.userId === user.id && item.videoId === videoId)
    );
    setWatchlist(updated);
  };

  const isInWatchlist = (videoId: string) => {
    if (!user) return false;
    return watchlist.some(item => 
      item.userId === user.id && item.videoId === videoId
    );
  };

  const getUserWatchlist = () => {
    if (!user) return [];
    return watchlist.filter(item => item.userId === user.id);
  };

  const addToHistory = (videoId: string, progressTime: number, completed: boolean = false) => {
    if (!user) return;

    const newHistory: WatchHistory = {
      id: Date.now().toString(),
      userId: user.id,
      videoId,
      watchedAt: new Date(),
      progressTime,
      completed
    };

    const existingIndex = history.findIndex(h => 
      h.userId === user.id && h.videoId === videoId
    );

    if (existingIndex >= 0) {
      const updated = [...history];
      updated[existingIndex] = newHistory;
      setHistory(updated);
    } else {
      setHistory([...history, newHistory]);
    }
  };

  const getUserHistory = () => {
    if (!user) return [];
    return history.filter(item => item.userId === user.id);
  };

  const markAsWatched = (videoId: string) => {
    if (!user) return;

    const updatedWatchlist = watchlist.map(item => {
      if (item.userId === user.id && item.videoId === videoId) {
        return { ...item, watched: true };
      }
      return item;
    });
    setWatchlist(updatedWatchlist);
  };

  return {
    watchlist: getUserWatchlist(),
    history: getUserHistory(),
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    addToHistory,
    markAsWatched,
    getUserStats: () => {
      if (!user) return { totalWatched: 0, totalTime: 0 };
      const userHistory = getUserHistory();
      const completed = userHistory.filter(h => h.completed);
      const totalTime = completed.reduce((sum, h) => sum + h.progressTime, 0);
      return {
        totalWatched: completed.length,
        totalTime: Math.floor(totalTime / 60) 
      };
    }
  };
};