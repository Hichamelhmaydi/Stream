import React from 'react';
import { useWatchlist } from '../hooks/useWatchlist';
import { useVideos } from '../hooks/useVideos';
import VideoCard from '../components/Video/VideoCard';
import './WatchlistPage.css';

const WatchlistPage: React.FC = () => {
  const { watchlist, removeFromWatchlist, markAsWatched } = useWatchlist();
  const { getVideoById } = useVideos();

  const watchlistVideos = watchlist
    .map(item => {
      const video = getVideoById(item.videoId);
      return video ? { ...video, watchlistItem: item } : null;
    })
    .filter(Boolean);

  const handleRemove = (videoId: string) => {
    removeFromWatchlist(videoId);
  };

  const handleMarkAsWatched = (videoId: string) => {
    markAsWatched(videoId);
  };

  return (
    <div className="watchlist-page">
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
        </div>
      ) : (
        <div className="watchlist-grid">
          {watchlistVideos.map((video) => (
            <div key={video!.id} className="watchlist-item">
              <VideoCard
                video={video!}
                showActions={true}
                onAddToWatchlist={() => {}}
                onRemoveFromWatchlist={handleRemove}
                inWatchlist={true}
              />
              <div className="watchlist-item-actions">
                <button
                  onClick={() => handleMarkAsWatched(video!.id)}
                  className={`btn btn-sm ${
                    video!.watchlistItem.watched ? 'btn-success' : 'btn-outline'
                  }`}
                >
                  {video!.watchlistItem.watched ? '✓ Vu' : 'Marquer comme vu'}
                </button>
                <button
                  onClick={() => handleRemove(video!.id)}
                  className="btn btn-sm btn-danger"
                >
                  Supprimer
                </button>
              </div>
              <div className="watchlist-meta">
                <span className="added-date">
                  Ajouté le: {new Date(video!.watchlistItem.addedAt).toLocaleDateString()}
                </span>
                {video!.watchlistItem.watched && (
                  <span className="watched-badge">✓ Visionné</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchlistPage;