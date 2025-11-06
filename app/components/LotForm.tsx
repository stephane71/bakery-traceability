'use client';

import { useState, FormEvent } from 'react';
import { MatierePremiere, LotFormData } from '@/app/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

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
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="text-2xl">Nouveau Lot</CardTitle>
        <CardDescription>Enregistrez un nouveau lot de matière première</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Matière Première */}
          <div className="space-y-2">
            <Label htmlFor="matierePremiere">
              Matière Première <span className="text-red-500">*</span>
            </Label>
            <Select
              value={formData.matierePremiere}
              onValueChange={(value) =>
                setFormData({ ...formData, matierePremiere: value as MatierePremiere })
              }
            >
              <SelectTrigger id="matierePremiere">
                <SelectValue placeholder="Sélectionner une matière première" />
              </SelectTrigger>
              <SelectContent>
                {matieresPremieresOptions.map((matiere) => (
                  <SelectItem key={matiere} value={matiere}>
                    {matiere.charAt(0).toUpperCase() + matiere.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Numéro de Lot */}
          <div className="space-y-2">
            <Label htmlFor="numeroLot">
              Numéro de Lot <span className="text-red-500">*</span>
            </Label>
            <Input
              type="text"
              id="numeroLot"
              value={formData.numeroLot}
              onChange={(e) => setFormData({ ...formData, numeroLot: e.target.value })}
              placeholder="Ex: LOT-2024-001"
              required
            />
          </div>

          {/* Quantité (optionnel) */}
          <div className="space-y-2">
            <Label htmlFor="quantite">
              Quantité <span className="text-muted-foreground text-xs">(optionnel)</span>
            </Label>
            <Input
              type="text"
              id="quantite"
              value={formData.quantite}
              onChange={(e) => setFormData({ ...formData, quantite: e.target.value })}
              placeholder="Ex: 25 kg"
            />
          </div>

          {/* Message de succès/erreur */}
          {message && (
            <div
              className={`p-4 rounded-lg border ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-900 border-green-200'
                  : 'bg-red-50 text-red-900 border-red-200'
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Bouton Enregistrer */}
          <Button type="submit" disabled={isLoading} className="w-full" size="lg">
            {isLoading ? 'Enregistrement...' : 'Enregistrer'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
