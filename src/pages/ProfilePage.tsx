import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useWatchlist } from '../hooks/useWatchlist';
import { getInitials } from '../utils/validation';
import './ProfilePage.css';

const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const { watchlist, history, getUserStats } = useWatchlist();
  const stats = getUserStats();

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getFavoriteCategory = () => {
    return 'Action'; 
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {getInitials(user?.username || '')}
        </div>
        <div className="profile-info">
          <h1>{user?.username}</h1>
          <p className="profile-email">{user?.email}</p>
          <p className="profile-joined">
            Membre depuis: {user ? formatDate(user.createdAt) : ''}
          </p>
        </div>
        <button onClick={logout} className="btn btn-danger">
          Déconnexion
        </button>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <div className="stat-value">{watchlist.length}</div>
          <div className="stat-label">Dans ma liste</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalWatched}</div>
          <div className="stat-label">Contenus visionnés</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalTime}</div>
          <div className="stat-label">Minutes visionnées</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{getFavoriteCategory()}</div>
          <div className="stat-label">Catégorie préférée</div>
        </div>
      </div>

      <div className="profile-sections">
        <section className="profile-section">
          <h2>Derniers visionnages</h2>
          {history.length === 0 ? (
            <p className="empty-message">Aucun visionnage récent</p>
          ) : (
            <div className="history-list">
              {history.slice(0, 5).map((item) => (
                <div key={item.id} className="history-item">
                  <div className="history-date">
                    {formatDate(item.watchedAt)}
                  </div>
                  <div className="history-progress">
                    Progression: {Math.floor(item.progressTime / 60)} min
                  </div>
                  {item.completed && (
                    <span className="completed-badge">Terminé</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="profile-section">
          <h2>Compte</h2>
          <div className="account-info">
            <div className="info-row">
              <span className="info-label">Nom d'utilisateur:</span>
              <span className="info-value">{user?.username}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Email:</span>
              <span className="info-value">{user?.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Date d'inscription:</span>
              <span className="info-value">
                {user ? formatDate(user.createdAt) : ''}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProfilePage;