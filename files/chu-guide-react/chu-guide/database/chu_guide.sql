-- CHU Guide Patient - MySQL (schema + données de base)
-- Notes:
-- 1) Le front React actuel utilise des données statiques (fichier JS).
-- 2) Ce script crée la base et insère buildings/services/qr_codes.
-- 3) Pour 'routes.etapes', ce script met un JSON vide '[]' (optionnel). Tu peux ensuite
--    remplacer par le JSON complet depuis src/data/hospitalData.js.

CREATE DATABASE IF NOT EXISTS chu_guide
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE chu_guide;

-- TABLE: buildings
CREATE TABLE IF NOT EXISTS buildings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(50) UNIQUE NOT NULL,
  nom VARCHAR(100) NOT NULL,
  description TEXT,
  icone VARCHAR(10),
  couleur VARCHAR(7),
  couleurBg VARCHAR(7)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- TABLE: services
CREATE TABLE IF NOT EXISTS services (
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
  CONSTRAINT fk_services_buildings
    FOREIGN KEY (batiment_id) REFERENCES buildings(id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- TABLE: routes
CREATE TABLE IF NOT EXISTS routes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  service_id INT NOT NULL,
  service_nom VARCHAR(100),
  point_depart VARCHAR(100) DEFAULT 'Entrée Principale',
  temps_estime INT,
  distance VARCHAR(20),
  etapes JSON NOT NULL,
  CONSTRAINT fk_routes_services
    FOREIGN KEY (service_id) REFERENCES services(id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- TABLE: qr_codes
CREATE TABLE IF NOT EXISTS qr_codes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(100) UNIQUE NOT NULL,
  url VARCHAR(200) NOT NULL,
  batiment VARCHAR(100),
  icone VARCHAR(10),
  couleur VARCHAR(7)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====== INSERTS: buildings ======
INSERT INTO buildings (id, code, nom, description, icone, couleur, couleurBg) VALUES
  (1, 'principal', 'Bâtiment Principal', 'Consultations, Urgences, Pharmacie, Laboratoire, Radiologie', '🏥', '#0a4fa8', '#e8f0fb'),
  (2, 'mere-enfant', 'Hôpital Mère-Enfant', 'Maternité, Pédiatrie, Néonatologie', '👶', '#e91e8c', '#fce4f2'),
  (3, 'oncologie', 'Centre d''Oncologie Hassan II', 'Chimiothérapie, Radiothérapie, Hématologie', '🎗️', '#7b2d8b', '#f3e5f5'),
  (4, 'specialites', 'Hôpital des Spécialités', 'Chirurgie, Cardiologie, Neurologie, Orthopédie', '🔬', '#00897b', '#e0f2f1'),
  (5, 'sante-mentale', 'Hôpital Santé Mentale', 'Psychiatrie, Psychologie, Addictologie', '🧠', '#f57c00', '#fff3e0')
ON DUPLICATE KEY UPDATE
  code = VALUES(code),
  nom = VALUES(nom),
  description = VALUES(description),
  icone = VALUES(icone),
  couleur = VALUES(couleur),
  couleurBg = VALUES(couleurBg);

-- ====== INSERTS: services ======
INSERT INTO services (
  id, batiment_id, batiment_code, nom, icone, etage, etage_num, salle, description, couleur, urgent
) VALUES
  (1, 1, 'principal', 'Consultation Générale', '🩺', 'Rez-de-chaussée', 0, 'Aile A - Salles 101 à 120', 'Consultations médicales générales', '#0a4fa8', 0),
  (2, 1, 'principal', 'Urgences', '🚨', 'Rez-de-chaussée', 0, 'Entrée Urgences (droite)', 'Accueil 24h/24 - 7j/7', '#e63946', 1),
  (3, 1, 'principal', 'Radiologie', '📡', '1er Étage', 1, 'Aile B - Salle 205', 'Radiographie, Scanner, IRM, Échographie', '#1565c0', 0),
  (4, 1, 'principal', 'Laboratoire d''Analyses', '🧪', 'Rez-de-chaussée', 0, 'Aile C - Salle 108', 'Analyses biologiques et hématologiques', '#1976d2', 0),
  (5, 1, 'principal', 'Pharmacie Hospitalière', '💊', 'Rez-de-chaussée', 0, 'Entrée principale - Gauche', 'Délivrance des médicaments', '#2e7d32', 0),

  (6, 2, 'mere-enfant', 'Maternité', '🤰', '1er Étage', 1, 'Aile Maternité - Salles 110 à 130', 'Accouchement, Suivi grossesse', '#e91e8c', 0),
  (7, 2, 'mere-enfant', 'Pédiatrie', '🧒', 'Rez-de-chaussée', 0, 'Aile Enfants - Salles 101 à 115', 'Soins aux enfants de 0 à 15 ans', '#d81b60', 0),
  (8, 2, 'mere-enfant', 'Néonatologie', '🍼', '2ème Étage', 2, 'Unité Néonatale', 'Soins intensifs nouveau-nés', '#ad1457', 0),

  (9, 3, 'oncologie', 'Chimiothérapie', '💉', 'Rez-de-chaussée', 0, 'Hôpital de Jour', 'Traitement par chimiothérapie ambulatoire', '#7b2d8b', 0),
  (10, 3, 'oncologie', 'Radiothérapie', '☢️', 'Sous-sol', -1, 'Bunker Radiothérapie', 'Irradiation thérapeutique', '#6a1b9a', 0),

  (11, 4, 'specialites', 'Cardiologie', '❤️', '1er Étage', 1, 'Aile Cardiologie - Salles 110 à 125', 'Cœur et vaisseaux sanguins', '#00897b', 0),
  (12, 4, 'specialites', 'Chirurgie', '🔪', '2ème Étage', 2, 'Blocs Opératoires', 'Chirurgie générale et spécialisée', '#00695c', 0),
  (13, 4, 'specialites', 'Neurologie', '🧬', '1er Étage', 1, 'Aile Neurologie - Salles 130 à 145', 'Maladies du système nerveux', '#004d40', 0),

  (14, 5, 'sante-mentale', 'Psychiatrie Adultes', '🧠', 'Rez-de-chaussée', 0, 'Aile A - Consultations', 'Consultations psychiatriques adultes', '#f57c00', 0),
  (15, 5, 'sante-mentale', 'Psychologie Clinique', '🌿', '1er Étage', 1, 'Unité de Psychologie', 'Suivi psychologique et thérapies', '#e65100', 0)
ON DUPLICATE KEY UPDATE
  batiment_id = VALUES(batiment_id),
  batiment_code = VALUES(batiment_code),
  nom = VALUES(nom),
  icone = VALUES(icone),
  etage = VALUES(etage),
  etage_num = VALUES(etage_num),
  salle = VALUES(salle),
  description = VALUES(description),
  couleur = VALUES(couleur),
  urgent = VALUES(urgent);

-- ====== INSERTS: qr_codes ======
INSERT INTO qr_codes (id, code, url, batiment, icone, couleur) VALUES
  (1, 'QR-PRINCIPAL-2024', '/map/principal', 'Bâtiment Principal', '🏥', '#0a4fa8'),
  (2, 'QR-MERE-ENFANT-2024', '/map/mere-enfant', 'Hôpital Mère-Enfant', '👶', '#e91e8c'),
  (3, 'QR-ONCOLOGIE-2024', '/map/oncologie', 'Centre d''Oncologie Hassan II', '🎗️', '#7b2d8b'),
  (4, 'QR-SPECIALITES-2024', '/map/specialites', 'Hôpital des Spécialités', '🔬', '#00897b'),
  (5, 'QR-SANTE-MENTALE-2024', '/map/sante-mentale', 'Hôpital Santé Mentale', '🧠', '#f57c00')
ON DUPLICATE KEY UPDATE
  code = VALUES(code),
  url = VALUES(url),
  batiment = VALUES(batiment),
  icone = VALUES(icone),
  couleur = VALUES(couleur);

-- ====== INSERTS: routes (optionnel) ======
-- On insère les temps/distance; le champ JSON 'etapes' est mis à [].
-- Si tu veux les étapes complètes, remplace '[]' par le JSON complet depuis hospitalData.js.
INSERT INTO routes (id, service_id, service_nom, point_depart, temps_estime, distance, etapes) VALUES
  (1, 1, 'Consultation Générale', 'Entrée Principale', 2, '120m', CAST('[]' AS JSON)),
  (2, 2, 'Urgences', 'Entrée Principale', 1, '50m', CAST('[]' AS JSON)),
  (3, 3, 'Radiologie', 'Entrée Principale', 4, '200m', CAST('[]' AS JSON)),
  (4, 4, 'Laboratoire', 'Entrée Principale', 2, '100m', CAST('[]' AS JSON)),
  (5, 5, 'Pharmacie', 'Entrée Principale', 1, '30m', CAST('[]' AS JSON)),
  (6, 6, 'Maternité', 'Entrée Principale', 5, '280m', CAST('[]' AS JSON)),
  (9, 9, 'Chimiothérapie', 'Entrée Principale', 6, '320m', CAST('[]' AS JSON)),
  (11, 11, 'Cardiologie', 'Entrée Principale', 6, '300m', CAST('[]' AS JSON)),
  (14, 14, 'Psychiatrie Adultes', 'Entrée Principale', 8, '400m', CAST('[]' AS JSON))
ON DUPLICATE KEY UPDATE
  service_id = VALUES(service_id),
  service_nom = VALUES(service_nom),
  point_depart = VALUES(point_depart),
  temps_estime = VALUES(temps_estime),
  distance = VALUES(distance),
  etapes = VALUES(etapes);

