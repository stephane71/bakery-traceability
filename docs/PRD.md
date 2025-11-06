Page Principale
├── Formulaire "Nouveau Lot"
│   ├── Select: Matière Première
│   ├── Input: Numéro de Lot
│   ├── Input: Quantité (optionnel)
│   └── Bouton: Enregistrer
└── Tableau "Historique"
└── Colonnes: Date | Matière | N°Lot | Quantité

Tu es un développeur expert en Next.js. Crée une application web de traçabilité des lots pour boulangerie avec les spécifications suivantes:

## Stack Technique
- Next.js 14+ avec App Router
- TypeScript
- Tailwind CSS pour le styling
- Stockage: fichiers CSV

## Fonctionnalités

### 1. Enregistrement de Lot
- Formulaire avec:
    - Select pour choisir la matière première (farine, œufs, sel, levure, beurre, eau, sucre)
    - Input pour le numéro de lot (requis)
    - Input pour la quantité (optionnel)
    - Date automatique (date du jour)
- Validation côté client
- Sauvegarde dans `lots.csv` avec la structure: `date,matiere_premiere,numero_lot,quantite`

### 2. Consultation des Lots
- Tableau affichant tous les lots enregistrés
- Colonnes: Date | Matière Première | N° Lot | Quantité
- Filtres:
    - Par matière première
    - Par date (date picker)
- Recherche par numéro de lot
- Tri par date décroissante par défaut

### 3. API Routes
- `POST /api/lots` - Ajouter un nouveau lot (append au CSV)
- `GET /api/lots` - Récupérer tous les lots (lecture du CSV)
- Gestion du fichier CSV côté serveur avec le module `fs`

## Structure du Projet
app/
├── page.tsx (page principale)
├── api/
│   └── lots/
│       └── route.ts
├── components/
│   ├── LotForm.tsx
│   └── LotTable.tsx
└── types/
└── index.ts

## Exigences UI/UX
- Design moderne et épuré avec Tailwind
- Responsive (mobile-first)
- Messages de succès/erreur clairs
- Formulaire se réinitialise après soumission
- Loading states pendant les requêtes

## Gestion des Données
- Créer le fichier `lots.csv` s'il n'existe pas
- Gérer les erreurs de lecture/écriture
- Parser correctement le CSV (gérer les virgules dans les données)

## Code Quality
- TypeScript strict
- Noms de variables explicites en français
- Commentaires pour les sections complexes
- Gestion d'erreurs complète

Génère le code complet avec tous les fichiers nécessaires.