import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <h2>StreamFlix</h2>
          <p>Votre plateforme de streaming préférée</p>
        </div>
        
        <div className="footer-links">
          <a href="/about">À propos</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Confidentialité</a>
          <a href="/terms">Conditions d'utilisation</a>
        </div>
        
        <div className="footer-copyright">
          <p>© {currentYear} StreamFlix. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;