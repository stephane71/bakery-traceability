'use client';

import { useState, useEffect, useMemo } from 'react';
import { Lot, MatierePremiere } from '@/app/types';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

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
      <Card>
        <CardContent className="flex justify-center items-center h-64 pt-6">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-destructive text-center">{error}</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Historique des Lots</CardTitle>
        <CardDescription>Consultez et filtrez tous les lots enregistrés</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Filtres */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Filtre Matière Première */}
            <div className="space-y-2">
              <Label htmlFor="filtreMatiere">Filtrer par matière</Label>
              <Select value={filtreMatiere} onValueChange={setFiltreMatiere}>
                <SelectTrigger id="filtreMatiere">
                  <SelectValue placeholder="Toutes les matières" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les matières</SelectItem>
                  {matieresPremieresOptions.map((matiere) => (
                    <SelectItem key={matiere} value={matiere}>
                      {matiere.charAt(0).toUpperCase() + matiere.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Filtre Date */}
            <div className="space-y-2">
              <Label htmlFor="filtreDate">Filtrer par date</Label>
              <Input
                type="date"
                id="filtreDate"
                value={filtreDate}
                onChange={(e) => setFiltreDate(e.target.value)}
              />
            </div>

            {/* Recherche Numéro */}
            <div className="space-y-2">
              <Label htmlFor="rechercheNumero">Rechercher par n° de lot</Label>
              <Input
                type="text"
                id="rechercheNumero"
                value={rechercheNumero}
                onChange={(e) => setRechercheNumero(e.target.value)}
                placeholder="Ex: LOT-2024"
              />
            </div>
          </div>

          {/* Bouton Reset */}
          {(filtreMatiere || filtreDate || rechercheNumero) && (
            <Button variant="link" onClick={resetFiltres} className="px-0">
              Réinitialiser les filtres
            </Button>
          )}
        </div>

        {/* Tableau */}
        <div className="rounded-md border">
          {lotsFiltres.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              {lots.length === 0
                ? 'Aucun lot enregistré pour le moment'
                : 'Aucun lot ne correspond aux filtres'}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Matière Première</TableHead>
                  <TableHead>N° de Lot</TableHead>
                  <TableHead>Quantité</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lotsFiltres.map((lot, index) => (
                  <TableRow key={index}>
                    <TableCell>{formatDate(lot.date)}</TableCell>
                    <TableCell>
                      {lot.matierePremiere.charAt(0).toUpperCase() + lot.matierePremiere.slice(1)}
                    </TableCell>
                    <TableCell className="font-medium">{lot.numeroLot}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {lot.quantite || '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        {/* Compteur */}
        <div className="text-sm text-muted-foreground text-right">
          {lotsFiltres.length} lot{lotsFiltres.length > 1 ? 's' : ''} affiché
          {lotsFiltres.length > 1 ? 's' : ''}
          {lotsFiltres.length !== lots.length && ` sur ${lots.length} au total`}
        </div>
      </CardContent>
    </Card>
  );
}
