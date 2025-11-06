'use client';

import { useState, useEffect, useMemo } from 'react';
import { Lot, MatierePremiere } from '@/app/types';

interface LotTableProps {
  refreshTrigger: number;
}

const matieresPremieresOptions: MatierePremiere[] = [
  'farine',
  'œufs',
  'sel',
  'levure',
  'beurre',
  'eau',
  'sucre',
];

export default function LotTable({ refreshTrigger }: LotTableProps) {
  const [lots, setLots] = useState<Lot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filtres
  const [filtreMatiere, setFiltreMatiere] = useState<string>('');
  const [filtreDate, setFiltreDate] = useState<string>('');
  const [rechercheNumero, setRechercheNumero] = useState<string>('');

  // Charger les lots
  const fetchLots = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/lots');
      const result = await response.json();

      if (result.success) {
        // Trier par date décroissante
        const lotsTries = result.data.sort((a: Lot, b: Lot) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        setLots(lotsTries);
      } else {
        setError(result.error || 'Erreur lors du chargement des lots');
      }
    } catch (err) {
      console.error('Erreur:', err);
      setError('Erreur de connexion au serveur');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLots();
  }, [refreshTrigger]);

  // Appliquer les filtres
  const lotsFiltres = useMemo(() => {
    return lots.filter((lot) => {
      // Filtre par matière première
      if (filtreMatiere && lot.matierePremiere !== filtreMatiere) {
        return false;
      }

      // Filtre par date
      if (filtreDate && lot.date !== filtreDate) {
        return false;
      }

      // Recherche par numéro de lot
      if (
        rechercheNumero &&
        !lot.numeroLot.toLowerCase().includes(rechercheNumero.toLowerCase())
      ) {
        return false;
      }

      return true;
    });
  }, [lots, filtreMatiere, filtreDate, rechercheNumero]);

  // Réinitialiser les filtres
  const resetFiltres = () => {
    setFiltreMatiere('');
    setFiltreDate('');
    setRechercheNumero('');
  };

  // Formater la date pour l'affichage
  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-red-600 text-center">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Historique des Lots</h2>

      {/* Filtres */}
      <div className="mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Filtre Matière Première */}
          <div>
            <label htmlFor="filtreMatiere" className="block text-sm font-medium text-gray-700 mb-2">
              Filtrer par matière
            </label>
            <select
              id="filtreMatiere"
              value={filtreMatiere}
              onChange={(e) => setFiltreMatiere(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Toutes les matières</option>
              {matieresPremieresOptions.map((matiere) => (
                <option key={matiere} value={matiere}>
                  {matiere.charAt(0).toUpperCase() + matiere.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Filtre Date */}
          <div>
            <label htmlFor="filtreDate" className="block text-sm font-medium text-gray-700 mb-2">
              Filtrer par date
            </label>
            <input
              type="date"
              id="filtreDate"
              value={filtreDate}
              onChange={(e) => setFiltreDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Recherche Numéro */}
          <div>
            <label htmlFor="rechercheNumero" className="block text-sm font-medium text-gray-700 mb-2">
              Rechercher par n° de lot
            </label>
            <input
              type="text"
              id="rechercheNumero"
              value={rechercheNumero}
              onChange={(e) => setRechercheNumero(e.target.value)}
              placeholder="Ex: LOT-2024"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Bouton Reset */}
        {(filtreMatiere || filtreDate || rechercheNumero) && (
          <button
            onClick={resetFiltres}
            className="text-sm text-blue-600 hover:text-blue-800 underline"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>

      {/* Tableau */}
      <div className="overflow-x-auto">
        {lotsFiltres.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            {lots.length === 0
              ? 'Aucun lot enregistré pour le moment'
              : 'Aucun lot ne correspond aux filtres'}
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Matière Première
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  N° de Lot
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quantité
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {lotsFiltres.map((lot, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(lot.date)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lot.matierePremiere.charAt(0).toUpperCase() + lot.matierePremiere.slice(1)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {lot.numeroLot}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {lot.quantite || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Compteur */}
      <div className="mt-4 text-sm text-gray-600 text-right">
        {lotsFiltres.length} lot{lotsFiltres.length > 1 ? 's' : ''} affiché
        {lotsFiltres.length > 1 ? 's' : ''}
        {lotsFiltres.length !== lots.length && ` sur ${lots.length} au total`}
      </div>
    </div>
  );
}
