import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import VideoCard from '../components/Video/VideoCard';
import { Video } from '../types';
import { useVideos } from '../hooks/useVideos';

const WatchlistPage: React.FC = () => {
  const { user, removeFromWatchlist } = useAuth();
  const { videos } = useVideos();
  const [watchlistVideos, setWatchlistVideos] = useState<Video[]>([]);

  useEffect(() => {
    if (user && videos.length > 0) {
      const userWatchlistIds = user.watchlist.map(id => parseInt(id));
      const filteredVideos = videos.filter(video => 
        userWatchlistIds.includes(video.id)
      );
      setWatchlistVideos(filteredVideos);
    }
  }, [user, videos]);

  if (!user) {
    return (
      <div className="not-authorized">
        <h2>Connectez-vous pour voir votre liste</h2>
        <p>Veuillez vous connecter pour accéder à votre liste de visionnage.</p>
      </div>
    );
  }

  const handleRemoveFromWatchlist = (videoId: number) => {
    removeFromWatchlist(videoId);
  };

  return (
    <div className="watchlist-page">
      <div className="container">
        <div className="page-header">
          <h1>Ma Liste</h1>
          <p className="subtitle">
            {watchlistVideos.length} élément{watchlistVideos.length !== 1 ? 's' : ''} dans votre liste
          </p>
        </div>

        {watchlistVideos.length === 0 ? (
          <div className="empty-watchlist">
            <div className="empty-icon">📋</div>
            <h2>Votre liste est vide</h2>
            <p>Ajoutez des films et séries que vous souhaitez regarder plus tard</p>
            <button 
              className="btn btn-primary"
              onClick={() => window.location.href = '/'}
            >
              Parcourir le catalogue
            </button>
          </div>
        ) : (
          <>
            <div className="watchlist-actions">
              <button 
                className="btn btn-danger"
                onClick={() => {
                  if (window.confirm('Vider toute votre liste ?')) {
                    watchlistVideos.forEach(video => {
                      removeFromWatchlist(video.id);
                    });
                  }
                }}
              >
                Vider la liste
              </button>
            </div>

            <div className="watchlist-grid">
              {watchlistVideos.map(video => (
                <div key={video.id} className="watchlist-item">
                  <VideoCard video={video} />
                  <div className="item-actions">
                    <button
                      onClick={() => handleRemoveFromWatchlist(video.id)}
                      className="btn btn-sm btn-danger"
                    >
                      Retirer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WatchlistPage;