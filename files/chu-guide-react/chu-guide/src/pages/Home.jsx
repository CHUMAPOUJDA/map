// src/pages/Home.jsx
// Page d'accueil : logo, message de bienvenue, bouton Scanner QR Code

import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="page-shell page-enter">
      {/* Section héro */}
      <div className="home-hero home-main">
        <div className="hero-orb orb-1"></div>
        <div className="hero-orb orb-2"></div>

        {/* Badge */}
        <div className="home-badge">
          <span className="online-dot"></span>
          Système actif — Oujda
        </div>

        {/* Logo */}
        <div className="home-logo-container">🏥</div>

        {/* Titre */}
        <h1 className="home-title">
          CHU Mohammed VI<br />
          <span className="home-title-sub">d'Oujda</span>
        </h1>
        <p className="home-subtitle">
          Guide Patient Intelligent • نظام توجيه المرضى
        </p>

        {/* Carte principale */}
        <div className="home-card">
          <h2>Bienvenue ! 👋</h2>
          <p>
            Scannez le QR code affiché dans le CHU pour être guidé
            vers votre service en quelques secondes.
          </p>

          {/* Bouton Scanner */}
          <Link to="/scan" style={{ textDecoration: 'none' }}>
            <button type="button" className="btn-scan">
              <i className="bi bi-qr-code-scan btn-icon-lg"></i>
              Scanner un QR Code
            </button>
          </Link>

          {/* Ou choisir directement */}
          <div className="home-divider">
            <div className="home-divider-line"></div>
            ou
            <div className="home-divider-line"></div>
          </div>

          <Link
            to="/services"
            style={{ textDecoration: 'none' }}
          >
            <button type="button" className="btn-secondary-home">
              <i className="bi bi-grid-3x3-gap"></i>
              Choisir un service manuellement
            </button>
          </Link>

          {/* Statistiques */}
          <div className="home-stats">
            <div className="stat-item">
              <span className="stat-number">9</span>
              <span className="stat-label">Services</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5</span>
              <span className="stat-label">Bâtiments</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Urgences</span>
            </div>
          </div>

          <div className="home-quick-grid">
            <Link to="/itineraire/2" className="quick-link-card">
              <span className="quick-link-icon">🚨</span>
              <span className="quick-link-text">Urgences</span>
            </Link>
            <Link to="/scan" className="quick-link-card">
              <span className="quick-link-icon">📱</span>
              <span className="quick-link-text">Scan rapide</span>
            </Link>
            <Link to="/services" className="quick-link-card">
              <span className="quick-link-icon">🧭</span>
              <span className="quick-link-text">Tous services</span>
            </Link>
          </div>
        </div>

        {/* Informations utiles */}
        <div className="home-info-glass">
          <div className="home-info-title">
            ℹ️ Comment utiliser ce guide ?
          </div>
          {[
            { num: '1', text: 'Scannez le QR code à l\'entrée du CHU' },
            { num: '2', text: 'Choisissez votre service ou bâtiment' },
            { num: '3', text: 'Suivez l\'itinéraire étape par étape' }
          ].map(step => (
            <div key={step.num} className="home-step">
              <span className="home-step-num">{step.num}</span>
              <span className="home-step-text">{step.text}</span>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
