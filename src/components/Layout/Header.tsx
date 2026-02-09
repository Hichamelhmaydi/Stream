import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">StreamFlix</Link>
        </div>
        
        <nav className="nav">
          <Link to="/">Accueil</Link>
          <Link to="/catalog">Catalogue</Link>
          {isAuthenticated && <Link to="/watchlist">Ma Liste</Link>}
        </nav>

        <div className="user-actions">
          {isAuthenticated ? (
            <div className="user-menu" >
              <div className="dropdown">
                <Link to="/profile" className="dropdown-item btn btn-link text-red">Profil</Link>
                <button onClick={handleLogout} className="dropdown-item logout btn btn-link">
                  Déconnexion
                </button>
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline">Connexion</Link>
              <Link to="/register" className="btn btn-primary">Inscription</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;