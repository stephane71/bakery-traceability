'use client';

import { useState } from 'react';
import LotForm from './components/LotForm';
import LotTable from './components/LotTable';

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleLotAdded = () => {
    // Incrémenter le trigger pour forcer le rafraîchissement du tableau
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Traçabilité des Lots - Boulangerie
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Système de gestion et suivi des matières premières
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Formulaire d'enregistrement */}
        <LotForm onLotAdded={handleLotAdded} />

        {/* Tableau historique */}
        <LotTable refreshTrigger={refreshTrigger} />
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            Application de traçabilité des lots - {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
