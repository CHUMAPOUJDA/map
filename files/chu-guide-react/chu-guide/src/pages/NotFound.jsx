// src/pages/NotFound.jsx
// Page 404 — affichée quand l'URL n'existe pas

import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="not-found page-enter">
      <div className="nf-code">404</div>

      <div style={{ fontSize: 64, marginBottom: 16 }}>🏥</div>

      <h2>Page introuvable</h2>
      <p>
        Cette page n'existe pas ou a été déplacée.<br />
        Vérifiez le QR code ou revenez à l'accueil.
      </p>

      <Link to="/" className="btn-home">
        <i className="bi bi-house-fill"></i>
        Retour à l'accueil
      </Link>

      <div style={{
        marginTop: 32,
        background: 'rgba(255,255,255,0.08)',
        borderRadius: 12,
        padding: '14px 20px',
        border: '1px solid rgba(255,255,255,0.12)',
        maxWidth: 320,
        width: '100%'
      }}>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
          Besoin d'aide ? Contactez l'accueil :
        </div>
        <div style={{ color: 'white', fontWeight: 700, fontSize: 16, marginTop: 4 }}>
          📞 +212 536 50 00 00
        </div>
      </div>

      <div style={{ marginTop: 24, color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>
        CHU Mohammed VI d'Oujda — Guide Patient
      </div>
    </div>
  );
}
