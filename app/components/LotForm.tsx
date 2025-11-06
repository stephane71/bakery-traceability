'use client';

import { useState, FormEvent } from 'react';
import { MatierePremiere, LotFormData } from '@/app/types';

interface LotFormProps {
  onLotAdded: () => void;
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

export default function LotForm({ onLotAdded }: LotFormProps) {
  const [formData, setFormData] = useState<LotFormData>({
    matierePremiere: 'farine',
    numeroLot: '',
    quantite: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      const dataToSend = {
        matierePremiere: formData.matierePremiere,
        numeroLot: formData.numeroLot,
        quantite: formData.quantite || undefined,
      };

      const response = await fetch('/api/lots', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      const result = await response.json();

      if (result.success) {
        setMessage({ type: 'success', text: 'Lot enregistré avec succès !' });
        // Réinitialiser le formulaire
        setFormData({
          matierePremiere: 'farine',
          numeroLot: '',
          quantite: '',
        });
        // Notifier le parent pour rafraîchir la liste
        onLotAdded();
      } else {
        setMessage({ type: 'error', text: result.error || 'Erreur lors de l\'enregistrement' });
      }
    } catch (error) {
      console.error('Erreur:', error);
      setMessage({ type: 'error', text: 'Erreur de connexion au serveur' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Nouveau Lot</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Matière Première */}
        <div>
          <label htmlFor="matierePremiere" className="block text-sm font-medium text-gray-700 mb-2">
            Matière Première <span className="text-red-500">*</span>
          </label>
          <select
            id="matierePremiere"
            value={formData.matierePremiere}
            onChange={(e) =>
              setFormData({ ...formData, matierePremiere: e.target.value as MatierePremiere })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            {matieresPremieresOptions.map((matiere) => (
              <option key={matiere} value={matiere}>
                {matiere.charAt(0).toUpperCase() + matiere.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Numéro de Lot */}
        <div>
          <label htmlFor="numeroLot" className="block text-sm font-medium text-gray-700 mb-2">
            Numéro de Lot <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="numeroLot"
            value={formData.numeroLot}
            onChange={(e) => setFormData({ ...formData, numeroLot: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ex: LOT-2024-001"
            required
          />
        </div>

        {/* Quantité (optionnel) */}
        <div>
          <label htmlFor="quantite" className="block text-sm font-medium text-gray-700 mb-2">
            Quantité <span className="text-gray-400 text-xs">(optionnel)</span>
          </label>
          <input
            type="text"
            id="quantite"
            value={formData.quantite}
            onChange={(e) => setFormData({ ...formData, quantite: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ex: 25 kg"
          />
        </div>

        {/* Message de succès/erreur */}
        {message && (
          <div
            className={`p-4 rounded-md ${
              message.type === 'success'
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Bouton Enregistrer */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Enregistrement...' : 'Enregistrer'}
        </button>
      </form>
    </div>
  );
}
