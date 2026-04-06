// src/pages/ChoixService.jsx
// Page de choix du service médical, groupée par bâtiment

import { Link, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getServicesGroupedByBuilding, getServiceById } from '../data/hospitalData';

export default function ChoixService() {
  const { batiment } = useParams(); // code du bâtiment si venu depuis QR scan
  const grouped = getServicesGroupedByBuilding();

  const [query, setQuery] = useState('');

  const normalizeText = (value) =>
    (value || '')
      .toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

  const normalizedQuery = normalizeText(query);

  const matchesQuery = (service) => {
    if (!normalizedQuery) return true;
    if (!service) return false;
    const haystack = [
      service?.nom,
      service?.description,
      service?.salle,
      service?.etage,
      service?.batiment_code,
    ]
      .map(normalizeText)
      .join(' ');
    return haystack.includes(normalizedQuery);
  };

  // Si un bâtiment est ciblé via QR code, afficher seulement ce bâtiment en premier
  const sorted = useMemo(() => {
    return batiment
      ? [
          ...grouped.filter(b => b.code === batiment),
          ...grouped.filter(b => b.code !== batiment),
        ]
      : grouped;
  }, [batiment, grouped]);

  // Application du filtre recherche
  const results = useMemo(() => {
    return sorted
      .map(b => ({
        ...b,
        services: (b.services || []).filter(matchesQuery),
      }))
      .filter(b => b.services.length > 0);
  }, [sorted, normalizedQuery]);

  const urgentService = getServiceById(2);
  const showUrgentCard = matchesQuery(urgentService);

  return (
    <div className="page-shell page-enter">
      <Navbar />

      <div style={{ flex: 1 }}>
        {/* En-tête */}
        <div className="choix-header">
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
            🏥
          </div>
          <h1>Choisissez votre service</h1>
          <p>
            {batiment
              ? `Bâtiment détecté via QR Code · Sélectionnez votre destination`
              : `Sélectionnez le service où vous souhaitez vous rendre`}
          </p>
        </div>

        <div className="choix-body">
          {/* Barre de recherche */}
          <div style={{
            background: 'white',
            borderRadius: 14,
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 16,
            boxShadow: 'var(--ombre-legere)',
            animation: 'fadeInUp 0.4s ease both'
          }}>
            <i className="bi bi-search" style={{ color: 'var(--gris-moyen)', fontSize: 16 }}></i>
            <input
              type="text"
              placeholder="Rechercher un service..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                fontSize: 14,
                width: '100%',
                fontFamily: 'var(--font-principale)',
                color: 'var(--gris-fonce)',
                background: 'transparent'
              }}
            />
          </div>

          {/* Urgences - mis en avant */}
          {showUrgentCard && (
            <Link to="/itineraire/2" style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'linear-gradient(135deg, #e63946, #c62828)',
                borderRadius: 16,
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginBottom: 16,
                boxShadow: '0 4px 20px rgba(230, 57, 70, 0.35)',
                cursor: 'pointer',
                animation: 'fadeInUp 0.4s ease 0.05s both'
              }}>
                <div style={{
                  width: 44,
                  height: 44,
                  background: 'rgba(255,255,255,0.2)',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  flexShrink: 0
                }}>🚨</div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: 'white', fontWeight: 700, fontSize: 15, fontFamily: 'var(--font-arabe)' }}>
                    Urgences
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>
                    Accès direct — Disponible 24h/24 · 7j/7
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', borderRadius: 20, padding: '4px 10px', fontSize: 11, fontWeight: 600 }}>
                    1 min
                  </span>
                  <i className="bi bi-chevron-right" style={{ color: 'white', fontSize: 16 }}></i>
                </div>
              </div>
            </Link>
          )}

          {/* Liste par bâtiment */}
          {results.length === 0 ? (
            <div
              className="building-section"
              style={{
                padding: '18px 20px',
                textAlign: 'center',
                boxShadow: 'var(--ombre-legere)',
              }}
            >
              <div style={{ fontSize: 34, marginBottom: 8 }}>🔎</div>
              <div style={{ fontWeight: 800, color: 'var(--gris-fonce)', marginBottom: 6 }}>
                Aucun résultat
              </div>
              <div style={{ fontSize: 12, color: 'var(--gris-moyen)', lineHeight: 1.6 }}>
                Essayez un autre mot-clé (nom, étage, salle...).
              </div>
            </div>
          ) : (
            results.map((batimentData, bIndex) => (
              <div
                key={batimentData.id}
                className="building-section"
                style={{ animationDelay: `${(bIndex + 1) * 0.08}s` }}
              >
              {/* En-tête bâtiment */}
              <div className="building-header">
                <div
                  className="building-icon"
                  style={{ background: batimentData.couleurBg }}
                >
                  {batimentData.icone}
                </div>
                <div>
                  <div className="building-name">{batimentData.nom}</div>
                  <div className="building-desc">{batimentData.description}</div>
                </div>
                {batiment === batimentData.code && (
                  <span style={{
                    marginLeft: 'auto',
                    background: '#e8f0fb',
                    color: 'var(--bleu-primaire)',
                    borderRadius: 20,
                    padding: '4px 10px',
                    fontSize: 10,
                    fontWeight: 700
                  }}>
                    📍 Ici
                  </span>
                )}
              </div>

              {/* Services du bâtiment */}
              {batimentData.services.map(service => (
                <Link
                  key={service.id}
                  to={`/itineraire/${service.id}`}
                  className="service-item"
                >
                  <div className="service-left">
                    <div
                      className="service-dot"
                      style={{ background: service.couleur }}
                    ></div>
                    <div className="service-info">
                      <div className="service-name">
                        {service.icone} {service.nom}
                      </div>
                      <div className="service-detail">
                        {service.etage} · {service.salle}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {service.urgent && (
                      <span className="service-badge urgence">Urgent</span>
                    )}
                    <i className="bi bi-chevron-right" style={{ color: 'var(--bleu-primaire)', fontSize: 14 }}></i>
                  </div>
                </Link>
              ))}
            </div>
            ))
          )}

          {/* Contact */}
          <div style={{
            background: 'white',
            borderRadius: 16,
            padding: '16px 20px',
            boxShadow: 'var(--ombre-legere)',
            display: 'flex',
            gap: 14,
            alignItems: 'center',
            animation: 'fadeInUp 0.5s ease 0.4s both'
          }}>
            <div style={{
              width: 44,
              height: 44,
              background: 'var(--bleu-clair)',
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              flexShrink: 0
            }}>📞</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gris-fonce)' }}>
                Besoin d'aide ?
              </div>
              <div style={{ fontSize: 12, color: 'var(--gris-moyen)' }}>
                Accueil principal : <strong style={{ color: 'var(--bleu-primaire)' }}>+212 536 50 00 00</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
