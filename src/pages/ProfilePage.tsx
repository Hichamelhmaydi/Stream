import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="not-authorized">
        <h2>Connectez-vous pour voir votre profil</h2>
      </div>
    );
  }

  const stats = {
    watchlistCount: user.watchlist.length,
    historyCount: user.watchHistory.length,
    joinedDate: new Date(user.createdAt).toLocaleDateString('fr-FR'),
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <h1>{user.username}</h1>
            <p className="profile-email">{user.email}</p>
            <p className="profile-joined">Membre depuis: {stats.joinedDate}</p>
          </div>
          <button onClick={logout} className="btn btn-danger">
            Déconnexion
          </button>
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <div className="stat-value">{stats.watchlistCount}</div>
            <div className="stat-label">Dans ma liste</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.historyCount}</div>
            <div className="stat-label">Visionnages</div>
          </div>
        </div>

        <div className="profile-sections">
          <section className="profile-section">
            <h2>Historique récent</h2>
            {user.watchHistory.length === 0 ? (
              <p className="empty-message">Aucun visionnage récent</p>
            ) : (
              <div className="history-list">
                {user.watchHistory.slice(0, 5).map((item, index) => (
                  <div key={index} className="history-item">
                    <div className="history-date">
                      {new Date(item.watchedAt).toLocaleDateString('fr-FR')}
                    </div>
                    <div className="history-progress">
                      Vidéo #{item.videoId} - {item.progressTime}s
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;