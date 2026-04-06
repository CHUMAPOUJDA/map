// src/pages/ScanQR.jsx
// Page de scan QR Code avec simulation et liens vers les bâtiments

import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { qrCodes } from '../data/hospitalData';

export default function ScanQR() {
  const navigate = useNavigate();

  const handleQrLink = (url) => {
    navigate(url);
  };

  return (
    <div className="page-shell page-enter">
      <Navbar />

      <div className="scan-page" style={{ flex: 1 }}>
        {/* En-tête */}
        <div className="scan-header">
          <div style={{
            width: 48,
            height: 48,
            background: 'rgba(255,255,255,0.15)',
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
            margin: '0 auto 14px'
          }}>
            📱
          </div>
          <h1>Scanner un QR Code</h1>
          <p>Pointez votre caméra vers un QR code du CHU</p>
        </div>

        <div className="scan-body">
          {/* Zone de scan simulée */}
          <div className="scan-qr-box">
            <div className="qr-frame">
              <div className="qr-corner tl"></div>
              <div className="qr-corner tr"></div>
              <div className="qr-corner bl"></div>
              <div className="qr-corner br"></div>
              <div className="qr-scan-line"></div>
              <i className="bi bi-qr-code qr-icon"></i>
            </div>

            <h3>Caméra prête à scanner</h3>
            <p>
              Placez le QR code dans le cadre ci-dessus.<br />
              La page s'ouvrira automatiquement.
            </p>

            <Link to="/services" className="btn-manual">
              <i className="bi bi-grid-3x3-gap"></i>
              Choisir un service manuellement
            </Link>
          </div>

          {/* QR codes disponibles */}
          <div className="qr-codes-grid">
            <h3>
              <i className="bi bi-qr-code me-2" style={{ color: 'var(--bleu-primaire)' }}></i>
              QR Codes disponibles dans le CHU
            </h3>
            <p style={{ fontSize: 12, color: 'var(--gris-moyen)', marginBottom: 14 }}>
              Chaque bâtiment possède son propre QR code à l'entrée.
              Appuyez sur un bâtiment pour simuler le scan.
            </p>

            {qrCodes.map((qr, index) => (
              <div
                key={qr.id}
                className="qr-link-item"
                onClick={() => handleQrLink(qr.url)}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="qr-link-left">
                  <div
                    className="qr-link-icon"
                    style={{ background: qr.couleur + '18' }}
                  >
                    {qr.icone}
                  </div>
                  <div>
                    <div className="qr-link-name">{qr.batiment}</div>
                    <div className="qr-link-url">{qr.url}</div>
                  </div>
                </div>
                <i className="bi bi-chevron-right" style={{ color: 'var(--bleu-primaire)', fontSize: 14 }}></i>
              </div>
            ))}
          </div>

          {/* Info */}
          <div style={{
            background: '#fff8e1',
            borderRadius: 14,
            padding: '14px 16px',
            marginTop: 14,
            border: '1px solid #ffe082',
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start'
          }}>
            <span style={{ fontSize: 20 }}>💡</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#f57c00', marginBottom: 4 }}>
                Conseil
              </div>
              <div style={{ fontSize: 12, color: '#795548', lineHeight: 1.6 }}>
                Les QR codes sont affichés à l'entrée de chaque bâtiment du CHU.
                Scannez-les avec l'application Appareil photo de votre téléphone.
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
