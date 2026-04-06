// ============================================================
// DONNÉES DE L'HÔPITAL CHU Mohammed VI d'Oujda
// Simule la base de données MySQL (tables: buildings, services, routes, qr_codes)
// ============================================================

// TABLE: buildings
export const buildings = [
  {
    id: 1,
    code: "principal",
    nom: "Bâtiment Principal",
    description: "Consultations, Urgences, Pharmacie, Laboratoire, Radiologie",
    icone: "🏥",
    couleur: "#0a4fa8",
    couleurBg: "#e8f0fb",
    position: { x: 140, y: 100 }
  },
  {
    id: 2,
    code: "mere-enfant",
    nom: "Hôpital Mère-Enfant",
    description: "Maternité, Pédiatrie, Néonatologie",
    icone: "👶",
    couleur: "#e91e8c",
    couleurBg: "#fce4f2",
    position: { x: 60, y: 180 }
  },
  {
    id: 3,
    code: "oncologie",
    nom: "Centre d'Oncologie Hassan II",
    description: "Chimiothérapie, Radiothérapie, Hématologie",
    icone: "🎗️",
    couleur: "#7b2d8b",
    couleurBg: "#f3e5f5",
    position: { x: 240, y: 180 }
  },
  {
    id: 4,
    code: "specialites",
    nom: "Hôpital des Spécialités",
    description: "Chirurgie, Cardiologie, Neurologie, Orthopédie",
    icone: "🔬",
    couleur: "#00897b",
    couleurBg: "#e0f2f1",
    position: { x: 140, y: 260 }
  },
  {
    id: 5,
    code: "sante-mentale",
    nom: "Hôpital Santé Mentale",
    description: "Psychiatrie, Psychologie, Addictologie",
    icone: "🧠",
    couleur: "#f57c00",
    couleurBg: "#fff3e0",
    position: { x: 60, y: 340 }
  }
];

// TABLE: services
export const services = [
  // Bâtiment Principal
  {
    id: 1,
    batiment_id: 1,
    batiment_code: "principal",
    nom: "Consultation Générale",
    icone: "🩺",
    etage: "Rez-de-chaussée",
    etage_num: 0,
    salle: "Aile A - Salles 101 à 120",
    description: "Consultations médicales générales",
    couleur: "#0a4fa8",
    urgent: false
  },
  {
    id: 2,
    batiment_id: 1,
    batiment_code: "principal",
    nom: "Urgences",
    icone: "🚨",
    etage: "Rez-de-chaussée",
    etage_num: 0,
    salle: "Entrée Urgences (droite)",
    description: "Accueil 24h/24 - 7j/7",
    couleur: "#e63946",
    urgent: true
  },
  {
    id: 3,
    batiment_id: 1,
    batiment_code: "principal",
    nom: "Radiologie",
    icone: "📡",
    etage: "1er Étage",
    etage_num: 1,
    salle: "Aile B - Salle 205",
    description: "Radiographie, Scanner, IRM, Échographie",
    couleur: "#1565c0",
    urgent: false
  },
  {
    id: 4,
    batiment_id: 1,
    batiment_code: "principal",
    nom: "Laboratoire d'Analyses",
    icone: "🧪",
    etage: "Rez-de-chaussée",
    etage_num: 0,
    salle: "Aile C - Salle 108",
    description: "Analyses biologiques et hématologiques",
    couleur: "#1976d2",
    urgent: false
  },
  {
    id: 5,
    batiment_id: 1,
    batiment_code: "principal",
    nom: "Pharmacie Hospitalière",
    icone: "💊",
    etage: "Rez-de-chaussée",
    etage_num: 0,
    salle: "Entrée principale - Gauche",
    description: "Délivrance des médicaments",
    couleur: "#2e7d32",
    urgent: false
  },
  // Hôpital Mère-Enfant
  {
    id: 6,
    batiment_id: 2,
    batiment_code: "mere-enfant",
    nom: "Maternité",
    icone: "🤰",
    etage: "1er Étage",
    etage_num: 1,
    salle: "Aile Maternité - Salles 110 à 130",
    description: "Accouchement, Suivi grossesse",
    couleur: "#e91e8c",
    urgent: false
  },
  {
    id: 7,
    batiment_id: 2,
    batiment_code: "mere-enfant",
    nom: "Pédiatrie",
    icone: "🧒",
    etage: "Rez-de-chaussée",
    etage_num: 0,
    salle: "Aile Enfants - Salles 101 à 115",
    description: "Soins aux enfants de 0 à 15 ans",
    couleur: "#d81b60",
    urgent: false
  },
  {
    id: 8,
    batiment_id: 2,
    batiment_code: "mere-enfant",
    nom: "Néonatologie",
    icone: "🍼",
    etage: "2ème Étage",
    etage_num: 2,
    salle: "Unité Néonatale",
    description: "Soins intensifs nouveau-nés",
    couleur: "#ad1457",
    urgent: false
  },
  // Centre Oncologie
  {
    id: 9,
    batiment_id: 3,
    batiment_code: "oncologie",
    nom: "Chimiothérapie",
    icone: "💉",
    etage: "Rez-de-chaussée",
    etage_num: 0,
    salle: "Hôpital de Jour",
    description: "Traitement par chimiothérapie ambulatoire",
    couleur: "#7b2d8b",
    urgent: false
  },
  {
    id: 10,
    batiment_id: 3,
    batiment_code: "oncologie",
    nom: "Radiothérapie",
    icone: "☢️",
    etage: "Sous-sol",
    etage_num: -1,
    salle: "Bunker Radiothérapie",
    description: "Irradiation thérapeutique",
    couleur: "#6a1b9a",
    urgent: false
  },
  // Hôpital Spécialités
  {
    id: 11,
    batiment_id: 4,
    batiment_code: "specialites",
    nom: "Cardiologie",
    icone: "❤️",
    etage: "1er Étage",
    etage_num: 1,
    salle: "Aile Cardiologie - Salles 110 à 125",
    description: "Cœur et vaisseaux sanguins",
    couleur: "#00897b",
    urgent: false
  },
  {
    id: 12,
    batiment_id: 4,
    batiment_code: "specialites",
    nom: "Chirurgie",
    icone: "🔪",
    etage: "2ème Étage",
    etage_num: 2,
    salle: "Blocs Opératoires",
    description: "Chirurgie générale et spécialisée",
    couleur: "#00695c",
    urgent: false
  },
  {
    id: 13,
    batiment_id: 4,
    batiment_code: "specialites",
    nom: "Neurologie",
    icone: "🧬",
    etage: "1er Étage",
    etage_num: 1,
    salle: "Aile Neurologie - Salles 130 à 145",
    description: "Maladies du système nerveux",
    couleur: "#004d40",
    urgent: false
  },
  // Santé Mentale
  {
    id: 14,
    batiment_id: 5,
    batiment_code: "sante-mentale",
    nom: "Psychiatrie Adultes",
    icone: "🧠",
    etage: "Rez-de-chaussée",
    etage_num: 0,
    salle: "Aile A - Consultations",
    description: "Consultations psychiatriques adultes",
    couleur: "#f57c00",
    urgent: false
  },
  {
    id: 15,
    batiment_id: 5,
    batiment_code: "sante-mentale",
    nom: "Psychologie Clinique",
    icone: "🌿",
    etage: "1er Étage",
    etage_num: 1,
    salle: "Unité de Psychologie",
    description: "Suivi psychologique et thérapies",
    couleur: "#e65100",
    urgent: false
  }
];

// TABLE: routes (itinéraires depuis l'entrée principale)
export const routes = [
  {
    id: 1,
    service_id: 1,
    service_nom: "Consultation Générale",
    point_depart: "Entrée Principale",
    temps_estime: 2,
    distance: "120m",
    etapes: [
      {
        numero: 1,
        titre: "Entrée Principale",
        description: "Vous êtes à l'entrée principale du CHU Mohammed VI.",
        icone: "🚪",
        direction: "Avancez tout droit"
      },
      {
        numero: 2,
        titre: "Hall d'Accueil",
        description: "Passez le hall d'accueil. Continuez tout droit sur 30 mètres.",
        icone: "🏛️",
        direction: "Tout droit"
      },
      {
        numero: 3,
        titre: "Couloir Principal - Aile A",
        description: "Tournez à gauche dans le Couloir A. Suivez les panneaux verts.",
        icone: "↰",
        direction: "Tournez à gauche"
      },
      {
        numero: 4,
        titre: "Service de Consultation",
        description: "Les salles de consultation sont de 101 à 120. Prenez un numéro à l'accueil.",
        icone: "🩺",
        direction: "Destination",
        estDestination: true
      }
    ]
  },
  {
    id: 2,
    service_id: 2,
    service_nom: "Urgences",
    point_depart: "Entrée Principale",
    temps_estime: 1,
    distance: "50m",
    etapes: [
      {
        numero: 1,
        titre: "Entrée Principale",
        description: "Vous êtes à l'entrée principale.",
        icone: "🚪",
        direction: "Tournez immédiatement à droite"
      },
      {
        numero: 2,
        titre: "Allée Urgences",
        description: "Suivez le couloir rouge sur 50 mètres. Les portes automatiques s'ouvrent.",
        icone: "🚨",
        direction: "Tout droit - Suivre le rouge"
      },
      {
        numero: 3,
        titre: "Service des Urgences",
        description: "Vous êtes aux urgences. Présentez-vous à l'infirmière d'accueil.",
        icone: "🏥",
        direction: "Destination",
        estDestination: true
      }
    ]
  },
  {
    id: 3,
    service_id: 3,
    service_nom: "Radiologie",
    point_depart: "Entrée Principale",
    temps_estime: 4,
    distance: "200m",
    etapes: [
      {
        numero: 1,
        titre: "Entrée Principale",
        description: "Entrez par l'entrée principale du CHU.",
        icone: "🚪",
        direction: "Tout droit"
      },
      {
        numero: 2,
        titre: "Hall d'Accueil",
        description: "Traversez le hall sur 30 mètres.",
        icone: "🏛️",
        direction: "Tout droit"
      },
      {
        numero: 3,
        titre: "Ascenseur ou Escalier",
        description: "Prenez l'ascenseur central ou l'escalier (droite) pour monter au 1er étage.",
        icone: "🛗",
        direction: "Montez au 1er étage"
      },
      {
        numero: 4,
        titre: "Couloir B - 1er Étage",
        description: "Tournez à droite et suivez le couloir bleu sur 40 mètres.",
        icone: "↱",
        direction: "Tournez à droite"
      },
      {
        numero: 5,
        titre: "Service de Radiologie",
        description: "Le service de Radiologie se trouve à droite, Salle 205. Enregistrez-vous à l'accueil.",
        icone: "📡",
        direction: "Destination",
        estDestination: true
      }
    ]
  },
  {
    id: 4,
    service_id: 4,
    service_nom: "Laboratoire",
    point_depart: "Entrée Principale",
    temps_estime: 2,
    distance: "100m",
    etapes: [
      {
        numero: 1,
        titre: "Entrée Principale",
        description: "Entrez par l'entrée principale.",
        icone: "🚪",
        direction: "Tout droit"
      },
      {
        numero: 2,
        titre: "Couloir C",
        description: "Après le hall, tournez à droite vers l'Aile C.",
        icone: "↱",
        direction: "Tournez à droite"
      },
      {
        numero: 3,
        titre: "Laboratoire d'Analyses",
        description: "Le laboratoire est à gauche, Salle 108. Déposez votre ordonnance à l'accueil.",
        icone: "🧪",
        direction: "Destination",
        estDestination: true
      }
    ]
  },
  {
    id: 5,
    service_id: 5,
    service_nom: "Pharmacie",
    point_depart: "Entrée Principale",
    temps_estime: 1,
    distance: "30m",
    etapes: [
      {
        numero: 1,
        titre: "Entrée Principale",
        description: "Entrez par l'entrée principale.",
        icone: "🚪",
        direction: "Tournez à gauche"
      },
      {
        numero: 2,
        titre: "Pharmacie Hospitalière",
        description: "La pharmacie est juste à gauche en entrant. Elle est accessible directement depuis l'entrée.",
        icone: "💊",
        direction: "Destination",
        estDestination: true
      }
    ]
  },
  {
    id: 6,
    service_id: 6,
    service_nom: "Maternité",
    point_depart: "Entrée Principale",
    temps_estime: 5,
    distance: "280m",
    etapes: [
      {
        numero: 1,
        titre: "Entrée Principale",
        description: "Sortez du bâtiment principal.",
        icone: "🚪",
        direction: "Sortez à gauche"
      },
      {
        numero: 2,
        titre: "Allée Centrale",
        description: "Suivez l'allée centrale du CHU vers le bâtiment Mère-Enfant (panneaux roses).",
        icone: "🛤️",
        direction: "Suivez les panneaux roses"
      },
      {
        numero: 3,
        titre: "Hôpital Mère-Enfant",
        description: "Entrez dans le bâtiment Mère-Enfant et prenez l'ascenseur au 1er étage.",
        icone: "🏥",
        direction: "Montez au 1er étage"
      },
      {
        numero: 4,
        titre: "Service Maternité",
        description: "Le service Maternité est à droite de l'ascenseur, salles 110 à 130.",
        icone: "🤰",
        direction: "Destination",
        estDestination: true
      }
    ]
  },
  {
    id: 9,
    service_id: 9,
    service_nom: "Chimiothérapie",
    point_depart: "Entrée Principale",
    temps_estime: 6,
    distance: "320m",
    etapes: [
      {
        numero: 1,
        titre: "Entrée Principale",
        description: "Sortez du bâtiment principal.",
        icone: "🚪",
        direction: "Sortez à droite"
      },
      {
        numero: 2,
        titre: "Allée Est",
        description: "Suivez l'allée Est vers le Centre d'Oncologie Hassan II (panneaux violets).",
        icone: "🛤️",
        direction: "Suivez les panneaux violets"
      },
      {
        numero: 3,
        titre: "Centre d'Oncologie Hassan II",
        description: "Entrez dans le centre et présentez-vous à l'accueil du rez-de-chaussée.",
        icone: "🎗️",
        direction: "Rez-de-chaussée"
      },
      {
        numero: 4,
        titre: "Hôpital de Jour - Chimio",
        description: "L'unité de chimiothérapie se trouve à gauche de l'accueil.",
        icone: "💉",
        direction: "Destination",
        estDestination: true
      }
    ]
  },
  {
    id: 11,
    service_id: 11,
    service_nom: "Cardiologie",
    point_depart: "Entrée Principale",
    temps_estime: 6,
    distance: "300m",
    etapes: [
      {
        numero: 1,
        titre: "Entrée Principale",
        description: "Sortez du bâtiment principal.",
        icone: "🚪",
        direction: "Tout droit vers le sud"
      },
      {
        numero: 2,
        titre: "Jardin Central",
        description: "Traversez le jardin central du CHU. Suivez les panneaux verts.",
        icone: "🌿",
        direction: "Tout droit"
      },
      {
        numero: 3,
        titre: "Hôpital des Spécialités",
        description: "Entrez dans l'Hôpital des Spécialités. Prenez l'ascenseur au 1er étage.",
        icone: "🏥",
        direction: "Montez au 1er étage"
      },
      {
        numero: 4,
        titre: "Service de Cardiologie",
        description: "Tournez à gauche, Aile Cardiologie, salles 110 à 125.",
        icone: "❤️",
        direction: "Destination",
        estDestination: true
      }
    ]
  },
  {
    id: 14,
    service_id: 14,
    service_nom: "Psychiatrie Adultes",
    point_depart: "Entrée Principale",
    temps_estime: 8,
    distance: "400m",
    etapes: [
      {
        numero: 1,
        titre: "Entrée Principale",
        description: "Sortez du bâtiment principal.",
        icone: "🚪",
        direction: "Tournez à gauche"
      },
      {
        numero: 2,
        titre: "Allée Ouest",
        description: "Suivez l'allée Ouest. Continuez sur 200 mètres.",
        icone: "🛤️",
        direction: "Suivez les panneaux oranges"
      },
      {
        numero: 3,
        titre: "Entrée Santé Mentale",
        description: "Entrez dans l'Hôpital de la Santé Mentale. L'accueil est face à vous.",
        icone: "🧠",
        direction: "Tout droit"
      },
      {
        numero: 4,
        titre: "Psychiatrie Adultes",
        description: "Le service de Psychiatrie adultes est au rez-de-chaussée, Aile A.",
        icone: "🌿",
        direction: "Destination",
        estDestination: true
      }
    ]
  }
];

// TABLE: qr_codes
export const qrCodes = [
  { id: 1, code: "QR-PRINCIPAL-2024", url: "/map/principal", batiment: "Bâtiment Principal", icone: "🏥", couleur: "#0a4fa8" },
  { id: 2, code: "QR-MERE-ENFANT-2024", url: "/map/mere-enfant", batiment: "Hôpital Mère-Enfant", icone: "👶", couleur: "#e91e8c" },
  { id: 3, code: "QR-ONCOLOGIE-2024", url: "/map/oncologie", batiment: "Centre d'Oncologie Hassan II", icone: "🎗️", couleur: "#7b2d8b" },
  { id: 4, code: "QR-SPECIALITES-2024", url: "/map/specialites", batiment: "Hôpital des Spécialités", icone: "🔬", couleur: "#00897b" },
  { id: 5, code: "QR-SANTE-MENTALE-2024", url: "/map/sante-mentale", batiment: "Hôpital Santé Mentale", icone: "🧠", couleur: "#f57c00" }
];

// Fonction utilitaire: obtenir la route d'un service
export function getRouteByServiceId(serviceId) {
  return routes.find(r => r.service_id === serviceId) || null;
}

// Fonction utilitaire: obtenir les services d'un bâtiment
export function getServicesByBuildingCode(code) {
  return services.filter(s => s.batiment_code === code);
}

// Fonction utilitaire: obtenir un service par id
export function getServiceById(id) {
  return services.find(s => s.id === parseInt(id)) || null;
}

// Fonction utilitaire: obtenir tous les services regroupés par bâtiment
export function getServicesGroupedByBuilding() {
  return buildings.map(b => ({
    ...b,
    services: services.filter(s => s.batiment_id === b.id)
  }));
}

// Schéma SQL (commentaire pour référence stage)
/*
CREATE TABLE buildings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(50) UNIQUE NOT NULL,
  nom VARCHAR(100) NOT NULL,
  description TEXT,
  icone VARCHAR(10),
  couleur VARCHAR(7),
  couleurBg VARCHAR(7)
);

CREATE TABLE services (
  id INT PRIMARY KEY AUTO_INCREMENT,
  batiment_id INT NOT NULL,
  batiment_code VARCHAR(50) NOT NULL,
  nom VARCHAR(100) NOT NULL,
  icone VARCHAR(10),
  etage VARCHAR(50),
  etage_num INT DEFAULT 0,
  salle VARCHAR(100),
  description TEXT,
  couleur VARCHAR(7),
  urgent BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (batiment_id) REFERENCES buildings(id)
);

CREATE TABLE routes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  service_id INT NOT NULL,
  service_nom VARCHAR(100),
  point_depart VARCHAR(100) DEFAULT 'Entrée Principale',
  temps_estime INT COMMENT 'en minutes',
  distance VARCHAR(20),
  etapes JSON,
  FOREIGN KEY (service_id) REFERENCES services(id)
);

CREATE TABLE qr_codes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(100) UNIQUE NOT NULL,
  url VARCHAR(200) NOT NULL,
  batiment VARCHAR(100),
  icone VARCHAR(10),
  couleur VARCHAR(7)
);
*/
