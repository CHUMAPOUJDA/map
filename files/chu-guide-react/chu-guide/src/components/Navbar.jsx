// src/components/Navbar.jsx
// Barre de navigation supérieure présente sur toutes les pages

import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="navbar-chu d-flex align-items-center justify-content-between">
      {/* Logo + Nom hôpital */}
      <Link to="/" className="navbar-brand">
        <div className="brand-logo">🏥</div>
        <div className="brand-text">
          <span className="brand-title">CHU Mohammed VI</span>
          <span className="brand-subtitle">Guide Patient • Oujda</span>
        </div>
      </Link>

      {/* Bouton retour (masqué sur la page d'accueil) */}
      {!isHome && (
        <button type="button" className="nav-back-btn" onClick={() => navigate(-1)}>
          <i className="bi bi-arrow-left"></i>
          Retour
        </button>
      )}
    </nav>
  );
}
