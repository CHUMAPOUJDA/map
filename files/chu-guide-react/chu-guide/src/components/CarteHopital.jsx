// src/components/CarteHopital.jsx
// Carte SVG interactive du CHU Mohammed VI d'Oujda
// Affiche les bâtiments, couloirs et le chemin animé vers la destination

export default function CarteHopital({ serviceId, batimentCode }) {

  // Couleur du chemin selon le service sélectionné
  const couleurChemin = (() => {
    if (!batimentCode) return '#0a4fa8';
    const couleurs = {
      'principal': '#0a4fa8',
      'mere-enfant': '#e91e8c',
      'oncologie': '#7b2d8b',
      'specialites': '#00897b',
      'sante-mentale': '#f57c00'
    };
    return couleurs[batimentCode] || '#0a4fa8';
  })();

  // Chemins SVG selon la destination
  const getCheminPath = () => {
    switch (batimentCode) {
      case 'principal':
        return "M 160 295 L 160 220 L 160 160";
      case 'mere-enfant':
        return "M 160 295 L 160 260 L 100 260 L 100 220";
      case 'oncologie':
        return "M 160 295 L 160 260 L 220 260 L 220 220";
      case 'specialites':
        return "M 160 295 L 160 280 L 160 230";
      case 'sante-mentale':
        return "M 160 295 L 160 260 L 90 260 L 90 310";
      default:
        return "M 160 295 L 160 220";
    }
  };

  return (
    <div className="carte-svg-wrapper">
      <svg
        viewBox="0 0 320 400"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto' }}
      >
        {/* Fond */}
        <rect width="320" height="400" fill="#eef2f8" rx="12" />

        {/* Jardins / espaces verts */}
        <rect x="10" y="170" width="50" height="40" rx="8" fill="#c8e6c9" opacity="0.7" />
        <rect x="260" y="170" width="50" height="40" rx="8" fill="#c8e6c9" opacity="0.7" />
        <rect x="10" y="280" width="80" height="50" rx="8" fill="#c8e6c9" opacity="0.5" />
        <rect x="230" y="280" width="80" height="50" rx="8" fill="#c8e6c9" opacity="0.5" />

        {/* === COULOIRS / ALLÉES === */}
        {/* Allée centrale verticale */}
        <rect x="148" y="150" width="24" height="180" rx="4" fill="#d0daf0" />
        {/* Allée horizontale principale */}
        <rect x="60" y="248" width="200" height="18" rx="4" fill="#d0daf0" />
        {/* Allées secondaires */}
        <rect x="88" y="200" width="144" height="14" rx="3" fill="#dce4f0" opacity="0.7" />

        {/* === BÂTIMENT PRINCIPAL === */}
        <rect x="90" y="60" width="140" height="100" rx="10" fill={batimentCode === 'principal' ? '#bbdefb' : '#ffffff'} stroke="#0a4fa8" strokeWidth={batimentCode === 'principal' ? 3 : 1.5} />
        {/* Fenêtres */}
        {[105, 130, 155, 180, 205].map(x => (
          <rect key={x} x={x} y="75" width="10" height="8" rx="1" fill="#90caf9" opacity="0.7" />
        ))}
        {[105, 130, 155, 180, 205].map(x => (
          <rect key={x + 'b'} x={x} y="100" width="10" height="8" rx="1" fill="#90caf9" opacity="0.7" />
        ))}
        {/* Label */}
        <text x="160" y="130" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0a4fa8">
          BÂTIMENT PRINCIPAL
        </text>
        <text x="160" y="142" textAnchor="middle" fontSize="7" fill="#5c7dbf">
          Consultations · Urgences
        </text>
        {/* Entrée principale */}
        <rect x="146" y="158" width="28" height="10" rx="3" fill="#0a4fa8" />
        <text x="160" y="165.5" textAnchor="middle" fontSize="6" fill="white" fontWeight="bold">ENTRÉE</text>

        {/* Indicateur d'étages */}
        <rect x="93" y="63" width="20" height="12" rx="3" fill="#0a4fa8" />
        <text x="103" y="71.5" textAnchor="middle" fontSize="6" fill="white">R+1</text>

        {/* === HÔPITAL MÈRE-ENFANT === */}
        <rect x="30" y="180" width="80" height="65" rx="10" fill={batimentCode === 'mere-enfant' ? '#fce4f2' : '#fff5fa'} stroke="#e91e8c" strokeWidth={batimentCode === 'mere-enfant' ? 3 : 1.5} />
        {[40, 60, 80].map(x => (
          <rect key={x} x={x} y="194" width="10" height="8" rx="1" fill="#f48fb1" opacity="0.7" />
        ))}
        <text x="70" y="218" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#c2185b">
          MÈRE-ENFANT
        </text>
        <text x="70" y="228" textAnchor="middle" fontSize="6" fill="#e91e8c">
          Maternité · Pédiatrie
        </text>

        {/* === CENTRE ONCOLOGIE === */}
        <rect x="210" y="180" width="80" height="65" rx="10" fill={batimentCode === 'oncologie' ? '#f3e5f5' : '#fdf6ff'} stroke="#7b2d8b" strokeWidth={batimentCode === 'oncologie' ? 3 : 1.5} />
        {[220, 240, 260].map(x => (
          <rect key={x} x={x} y="194" width="10" height="8" rx="1" fill="#ce93d8" opacity="0.7" />
        ))}
        <text x="250" y="218" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6a1b9a">
          ONCOLOGIE
        </text>
        <text x="250" y="228" textAnchor="middle" fontSize="6" fill="#7b2d8b">
          Hassan II
        </text>

        {/* === HÔPITAL SPÉCIALITÉS === */}
        <rect x="90" y="270" width="140" height="70" rx="10" fill={batimentCode === 'specialites' ? '#e0f2f1' : '#f5fffe'} stroke="#00897b" strokeWidth={batimentCode === 'specialites' ? 3 : 1.5} />
        {[105, 130, 155, 180, 205].map(x => (
          <rect key={x} x={x} y="284" width="10" height="8" rx="1" fill="#80cbc4" opacity="0.7" />
        ))}
        <text x="160" y="313" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#00695c">
          SPÉCIALITÉS
        </text>
        <text x="160" y="325" textAnchor="middle" fontSize="6.5" fill="#00897b">
          Cardiologie · Chirurgie
        </text>

        {/* === SANTÉ MENTALE === */}
        <rect x="20" y="340" width="80" height="50" rx="10" fill={batimentCode === 'sante-mentale' ? '#fff3e0' : '#fffdf5'} stroke="#f57c00" strokeWidth={batimentCode === 'sante-mentale' ? 3 : 1.5} />
        {[30, 52, 74].map(x => (
          <rect key={x} x={x} y="354" width="9" height="7" rx="1" fill="#ffcc80" opacity="0.7" />
        ))}
        <text x="60" y="373" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#e65100">
          SANTÉ MENTALE
        </text>
        <text x="60" y="382" textAnchor="middle" fontSize="6" fill="#f57c00">
          Psychiatrie
        </text>

        {/* === ENTRÉE PRINCIPALE (POINT DE DÉPART) === */}
        {/* Voie d'accès */}
        <rect x="140" y="295" width="40" height="30" rx="4" fill="#b0c4de" />
        <text x="160" y="313.5" textAnchor="middle" fontSize="6" fill="#ffffff" fontWeight="bold">ACCÈS</text>

        {/* Parking */}
        <rect x="250" y="340" width="60" height="50" rx="8" fill="#e8edf5" stroke="#8a9ab5" strokeWidth="1" strokeDasharray="3,2" />
        <text x="280" y="362" textAnchor="middle" fontSize="8" fill="#8a9ab5">🅿️</text>
        <text x="280" y="376" textAnchor="middle" fontSize="6" fill="#8a9ab5">Parking</text>

        {/* === CHEMIN ANIMÉ === */}
        {batimentCode && (
          <>
            <path
              d={getCheminPath()}
              fill="none"
              stroke={couleurChemin}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="800"
              strokeDashoffset="800"
              opacity="0.85"
              style={{
                animation: 'draw 2s ease forwards 0.3s'
              }}
            />
            {/* Points de passage */}
            {[
              { cx: 160, cy: 295, label: 'Départ' },
            ].map((pt, i) => (
              <circle
                key={i}
                cx={pt.cx}
                cy={pt.cy}
                r="6"
                fill={couleurChemin}
                opacity="0.9"
              />
            ))}
          </>
        )}

        {/* Marqueur position actuelle (point de départ toujours visible) */}
        <circle cx="160" cy="295" r="8" fill="#0a4fa8" opacity="0.2" />
        <circle cx="160" cy="295" r="5" fill="#0a4fa8" />
        <circle cx="160" cy="295" r="2.5" fill="white" />

        {/* Ascenseurs */}
        {[
          { x: 128, y: 80, label: 'Asc' },
          { x: 128, y: 282, label: 'Asc' },
        ].map((el, i) => (
          <g key={i}>
            <rect x={el.x} y={el.y} width="14" height="14" rx="3" fill="#ffd54f" stroke="#f9a825" strokeWidth="1" />
            <text x={el.x + 7} y={el.y + 9.5} textAnchor="middle" fontSize="5.5" fill="#5d4037" fontWeight="bold">{el.label}</text>
          </g>
        ))}

        {/* Escaliers */}
        {[
          { x: 188, y: 80 },
          { x: 188, y: 282 },
        ].map((el, i) => (
          <g key={i}>
            <rect x={el.x} y={el.y} width="14" height="14" rx="3" fill="#b0bec5" stroke="#78909c" strokeWidth="1" />
            <text x={el.x + 7} y={el.y + 9.5} textAnchor="middle" fontSize="5.5" fill="#37474f" fontWeight="bold">ESC</text>
          </g>
        ))}

        {/* Boussole */}
        <g transform="translate(286, 22)">
          <circle cx="12" cy="12" r="12" fill="rgba(255,255,255,0.85)" stroke="#8a9ab5" strokeWidth="1" />
          <text x="12" y="9" textAnchor="middle" fontSize="7" fill="#e63946" fontWeight="bold">N</text>
          <text x="12" y="19" textAnchor="middle" fontSize="6" fill="#8a9ab5">S</text>
          <text x="7" y="14.5" textAnchor="middle" fontSize="6" fill="#8a9ab5">O</text>
          <text x="18" y="14.5" textAnchor="middle" fontSize="6" fill="#8a9ab5">E</text>
          <line x1="12" y1="10" x2="12" y2="4" stroke="#e63946" strokeWidth="1.5" />
        </g>

        {/* Légende */}
        <rect x="8" y="8" width="80" height="46" rx="6" fill="rgba(255,255,255,0.85)" />
        <text x="48" y="20" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#2c3e5d">LÉGENDE</text>
        {[
          { color: '#ffd54f', label: 'Ascenseur', y: 30 },
          { color: '#b0bec5', label: 'Escalier', y: 40 },
          { color: '#0a4fa8', label: 'Votre position', y: 50 },
        ].map(item => (
          <g key={item.y}>
            <rect x="14" y={item.y - 5} width="7" height="7" rx="1.5" fill={item.color} />
            <text x="25" y={item.y + 1} fontSize="6" fill="#555">{item.label}</text>
          </g>
        ))}
      </svg>

      {/* CSS pour l'animation du chemin */}
      <style>{`
        @keyframes draw {
          from { stroke-dashoffset: 800; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
