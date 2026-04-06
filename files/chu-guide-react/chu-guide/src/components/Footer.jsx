// src/components/Footer.jsx
// Pied de page avec crédits

export default function Footer() {
  return (
    <footer className="footer-chu">
      <div className="footer-logo">🏥</div>
      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}>
        CHU Mohammed VI d'Oujda — Système de Guidage Patient
      </div>
      <div className="footer-divider"></div>
      <div className="footer-credits">
        Réalisé par DAWSON SUHAYB &amp; TAJ YASSINE TAHA
      </div>
      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
        2ème Année Développement Digital — Option Web Full Stack • OFPPT
      </div>
    </footer>
  );
}
