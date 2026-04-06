// src/pages/Itineraire.jsx
// Page d'affichage de l'itinéraire vers le service sélectionné
// Montre la carte SVG, les étapes, le temps estimé

import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CarteHopital from '../components/CarteHopital';
import { getServiceById, getRouteByServiceId } from '../data/hospitalData';

export default function Itineraire() {
  const { serviceId } = useParams();
  const [etapeActive, setEtapeActive] = useState(0);

  const service = getServiceById(serviceId);
  const route = getRouteByServiceId(parseInt(serviceId));

  // Si l'utilisateur change de service, on remet l'étape à 1.
  useEffect(() => {
    setEtapeActive(0);
  }, [serviceId]);

  // Service non trouvé
  if (!service) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center' }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>🔍</div>
          <h2 style={{ fontFamily: 'var(--font-arabe)', color: 'var(--gris-fonce)', marginBottom: 8 }}>
            Service introuvable
          </h2>
          <p style={{ color: 'var(--gris-moyen)', fontSize: 14, marginBottom: 24 }}>
            Ce service n'existe pas dans notre base de données.
          </p>
          <Link to="/services" className="btn-scan" style={{ maxWidth: 280, borderRadius: 12, padding: '12px 20px', fontSize: 14, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <i className="bi bi-arrow-left"></i>
            Retour aux services
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Itinéraire par défaut si pas de route définie
  const itineraire = route || {
    temps_estime: 3,
    distance: '150m',
    etapes: [
      { numero: 1, titre: 'Entrée Principale', description: 'Vous êtes à l\'entrée principale du CHU.', icone: '🚪', direction: 'Avancez tout droit' },
      { numero: 2, titre: service.nom, description: `Suivez les panneaux vers ${service.nom}.`, icone: service.icone, direction: 'Destination', estDestination: true }
    ]
  };

  const etapes = itineraire.etapes;
  const progression = ((etapeActive + 1) / etapes.length) * 100;

  return (
    <div className="page-shell page-enter">
      <Navbar />

      <div style={{ flex: 1 }}>
        {/* En-tête */}
        <div className="itineraire-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
            <div style={{
              width: 52,
              height: 52,
              background: 'rgba(255,255,255,0.15)',
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
              flexShrink: 0,
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              {service.icone}
            </div>
            <div>
              <h1>{service.nom}</h1>
              <p>{service.batiment_code === 'principal' ? 'Bâtiment Principal' : service.description}</p>
            </div>
          </div>

          {/* Barre de progression */}
          <div style={{
            background: 'rgba(255,255,255,0.15)',
            borderRadius: 30,
            height: 5,
            marginTop: 8,
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${progression}%`,
              height: '100%',
              background: 'white',
              borderRadius: 30,
              transition: 'width 0.4s ease'
            }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.7)', fontSize: 11, marginTop: 4 }}>
            <span>Départ</span>
            <span>Étape {etapeActive + 1}/{etapes.length}</span>
            <span>Arrivée</span>
          </div>
        </div>

        <div className="itineraire-body">
          {/* Cartes info rapides */}
          <div className="info-cards">
            <div className="info-card" style={{ animationDelay: '0s' }}>
              <div className="ic-icon">⏱️</div>
              <span className="ic-value">{itineraire.temps_estime} min</span>
              <span className="ic-label">Durée</span>
            </div>
            <div className="info-card" style={{ animationDelay: '0.05s' }}>
              <div className="ic-icon">📍</div>
              <span className="ic-value">{itineraire.distance || '~150m'}</span>
              <span className="ic-label">Distance</span>
            </div>
            <div className="info-card" style={{ animationDelay: '0.1s' }}>
              <div className="ic-icon">🏢</div>
              <span className="ic-value">
                {service.etage_num === 0 ? 'RDC' : service.etage_num === -1 ? 'SS' : `Ét.${service.etage_num}`}
              </span>
              <span className="ic-label">Étage</span>
            </div>
          </div>

          {/* Message itinéraire résumé */}
          <div style={{
            background: 'linear-gradient(135deg, var(--bleu-primaire), var(--bleu-secondaire))',
            borderRadius: 16,
            padding: '16px 18px',
            marginBottom: 14,
            color: 'white',
            animation: 'fadeInUp 0.5s ease 0.15s both'
          }}>
            <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 6 }}>
              📍 Depuis l'Entrée Principale
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.7 }}>
              {etapes.map((e, i) => (
                <span key={i}>
                  {i > 0 && <span style={{ opacity: 0.6 }}> → </span>}
                  <span style={{ fontWeight: i === etapes.length - 1 ? 700 : 400 }}>
                    {e.titre}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Carte du CHU */}
          <div className="carte-container">
            <div className="section-title">
              <i className="bi bi-map"></i>
              Plan du CHU
            </div>
            <CarteHopital serviceId={serviceId} batimentCode={service.batiment_code} />
            <div className="carte-legende">
              <div className="legende-item">
                <div className="legende-dot" style={{ background: '#0a4fa8' }}></div>
                Bâtiment Principal
              </div>
              <div className="legende-item">
                <div className="legende-dot" style={{ background: '#e91e8c' }}></div>
                Mère-Enfant
              </div>
              <div className="legende-item">
                <div className="legende-dot" style={{ background: '#00897b' }}></div>
                Spécialités
              </div>
              <div className="legende-item">
                <div className="legende-dot" style={{ background: '#7b2d8b' }}></div>
                Oncologie
              </div>
              <div className="legende-item">
                <div className="legende-dot" style={{ background: '#f57c00' }}></div>
                Santé Mentale
              </div>
            </div>
          </div>

          {/* Étapes détaillées */}
          <div className="section-card">
            <div className="section-title">
              <i className="bi bi-signpost-2"></i>
              Étapes à suivre
            </div>

            <ul className="etape-list">
              {etapes.map((etape, index) => (
                <li
                  key={index}
                  className="etape-item"
                  onClick={() => setEtapeActive(index)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="etape-left">
                    <div className={`etape-numero ${etape.estDestination ? 'destination' : ''}`}
                      style={index <= etapeActive ? { background: etape.estDestination ? '#2a9d8f' : 'var(--bleu-primaire)' } : { background: '#d0daf0', color: '#8a9ab5' }}
                    >
                      {index < etapeActive ? '✓' : index + 1}
                    </div>
                    {index < etapes.length - 1 && (
                      <div className="etape-ligne"
                        style={{ background: index < etapeActive ? 'var(--bleu-primaire)' : '#e0e8f5' }}
                      ></div>
                    )}
                  </div>

                  <div className="etape-content"
                    style={{ background: etapeActive === index ? '#f0f6ff' : 'transparent', borderRadius: 10, padding: '6px 10px', flex: 1 }}
                  >
                    <div className="etape-title">
                      {etape.icone} {etape.titre}
                    </div>
                    <div className="etape-desc">{etape.description}</div>
                    <div className="etape-icon-tag">
                      <i className={`bi ${etape.estDestination ? 'bi-geo-alt-fill' : 'bi-arrow-right-circle'}`}></i>
                      {etape.direction}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Informations sur le service */}
          <div className="section-card" style={{ animationDelay: '0.2s' }}>
            <div className="section-title">
              <i className="bi bi-info-circle"></i>
              Informations du service
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Service', value: service.nom, icon: 'bi-heart-pulse' },
                { label: 'Étage', value: service.etage, icon: 'bi-building' },
                { label: 'Localisation', value: service.salle, icon: 'bi-geo-alt' },
                { label: 'Description', value: service.description, icon: 'bi-info-circle' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 32,
                    height: 32,
                    background: 'var(--bleu-clair)',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <i className={`bi ${item.icon}`} style={{ color: 'var(--bleu-primaire)', fontSize: 14 }}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--gris-moyen)', marginBottom: 1 }}>{item.label}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gris-fonce)' }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Boutons navigation étapes */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
            <button
              type="button"
              onClick={() => setEtapeActive(Math.max(0, etapeActive - 1))}
              disabled={etapeActive === 0}
              style={{
                flex: 1,
                background: etapeActive === 0 ? '#f0f2f5' : 'white',
                border: '1.5px solid #e0e8f5',
                borderRadius: 12,
                padding: '12px',
                fontSize: 14,
                fontWeight: 600,
                cursor: etapeActive === 0 ? 'not-allowed' : 'pointer',
                color: etapeActive === 0 ? '#b0bec5' : 'var(--bleu-primaire)',
                fontFamily: 'var(--font-principale)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6
              }}
            >
              <i className="bi bi-arrow-left"></i>
              Précédent
            </button>

            {etapeActive < etapes.length - 1 ? (
              <button
                type="button"
                onClick={() => setEtapeActive(Math.min(etapes.length - 1, etapeActive + 1))}
                style={{
                  flex: 1,
                  background: 'linear-gradient(135deg, var(--bleu-primaire), var(--bleu-secondaire))',
                  border: 'none',
                  borderRadius: 12,
                  padding: '12px',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  color: 'white',
                  fontFamily: 'var(--font-principale)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  boxShadow: '0 4px 14px rgba(10,79,168,0.3)'
                }}
              >
                Suivant
                <i className="bi bi-arrow-right"></i>
              </button>
            ) : (
              <div style={{
                flex: 1,
                background: 'linear-gradient(135deg, #2a9d8f, #21867a)',
                borderRadius: 12,
                padding: '12px',
                fontSize: 14,
                fontWeight: 600,
                color: 'white',
                fontFamily: 'var(--font-principale)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                boxShadow: '0 4px 14px rgba(42,157,143,0.3)'
              }}>
                ✅ Arrivé !
              </div>
            )}
          </div>

          {/* Retour à la liste */}
          <Link to="/services" style={{ textDecoration: 'none' }}>
            <button style={{
              width: '100%',
              background: 'transparent',
              border: '1.5px solid #e0e8f5',
              borderRadius: 12,
              padding: '12px',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              color: 'var(--gris-moyen)',
              fontFamily: 'var(--font-principale)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8
            }}>
              <i className="bi bi-grid-3x3-gap"></i>
              Choisir un autre service
            </button>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
