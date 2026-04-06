// src/App.jsx
// Fichier principal : configuration de toutes les routes React Router

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import ScanQR from './pages/ScanQR';
import ChoixService from './pages/ChoixService';
import Itineraire from './pages/Itineraire';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Page d'accueil */}
        <Route path="/" element={<Home />} />

        {/* Page scan QR code */}
        <Route path="/scan" element={<ScanQR />} />

        {/* Liste de tous les services */}
        <Route path="/services" element={<ChoixService />} />

        {/* Redirection depuis QR code d'un bâtiment → liste filtrée par bâtiment */}
        <Route path="/map/:batiment" element={<ChoixService />} />

        {/* Itinéraire vers un service spécifique */}
        <Route path="/itineraire/:serviceId" element={<Itineraire />} />

        {/* Redirections de compatibilité */}
        <Route path="/carte" element={<Navigate to="/services" replace />} />

        {/* Page 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
