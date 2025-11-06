# Traçabilité des Lots - Boulangerie

Application web de traçabilité des lots de matières premières pour boulangerie, développée avec Next.js.

## Fonctionnalités

### Page d'Accueil (/)
- Présentation du produit avec design moderne
- Navigation rapide vers les fonctionnalités principales
- Affichage des matières premières suivies
- Mise en avant des caractéristiques clés

### Enregistrement de Lots (/lots/enter)
- Formulaire intuitif pour enregistrer un nouveau lot
- Sélection de la matière première (farine, œufs, sel, levure, beurre, eau, sucre)
- Saisie du numéro de lot (obligatoire)
- Saisie de la quantité (optionnelle)
- Date automatique (date du jour)
- Validation côté client
- Messages de succès/erreur clairs
- Redirection automatique vers l'historique après enregistrement

### Consultation des Lots (/lots)
- Tableau d'historique complet des lots enregistrés
- Tri automatique par date décroissante
- **Filtres disponibles :**
  - Par matière première
  - Par date (sélecteur de date)
  - Recherche par numéro de lot
- Interface responsive (mobile-first)
- Compteur de lots affichés
- Bouton d'accès rapide pour enregistrer un nouveau lot

## Stack Technique

- **Framework :** Next.js 14+ avec App Router
- **Langage :** TypeScript (mode strict)
- **Styling :** Tailwind CSS
- **Stockage :** Fichiers CSV (système de fichiers local)
- **API :** Next.js API Routes

## Structure du Projet

```
bakery-traceability/
├── app/
│   ├── api/
│   │   └── lots/
│   │       └── route.ts           # API GET/POST pour les lots
│   ├── components/
│   │   ├── LotForm.tsx            # Formulaire d'enregistrement
│   │   ├── LotTable.tsx           # Tableau avec filtres
│   │   └── Navigation.tsx         # Composant de navigation
│   ├── lots/
│   │   ├── page.tsx               # Page historique des lots
│   │   └── enter/
│   │       └── page.tsx           # Page formulaire nouveau lot
│   ├── types/
│   │   └── index.ts               # Types TypeScript
│   ├── layout.tsx                 # Layout principal
│   └── page.tsx                   # Page d'accueil
├── data/
│   └── lots.csv                   # Données des lots (créé automatiquement)
└── docs/
    └── PRD.md                     # Spécifications du projet
```

## Routes de l'Application

- **`/`** - Page d'accueil avec présentation du produit
- **`/lots`** - Historique et consultation des lots avec filtres
- **`/lots/enter`** - Formulaire d'enregistrement d'un nouveau lot

## Installation

1. Cloner le projet
```bash
git clone <repository-url>
cd bakery-traceability
```

2. Installer les dépendances
```bash
npm install
```

3. Lancer le serveur de développement
```bash
npm run dev
```

4. Ouvrir l'application dans le navigateur
```
http://localhost:3000
```

## Utilisation

### Navigation
L'application comprend 3 pages principales accessibles via la navigation :
- **Accueil** : Page de présentation
- **Historique** : Consultation des lots
- **Nouveau Lot** : Enregistrement d'un lot

### Enregistrer un Lot
1. Accéder à la page `/lots/enter` ou cliquer sur "Enregistrer un lot" depuis l'accueil
2. Sélectionner la matière première dans le menu déroulant
3. Saisir le numéro de lot (ex: LOT-2024-001)
4. Optionnellement, saisir la quantité (ex: 25 kg)
5. Cliquer sur "Enregistrer"
6. Après succès, redirection automatique vers la page d'historique

### Consulter et Filtrer les Lots
1. Accéder à la page `/lots` ou cliquer sur "Consulter l'historique" depuis l'accueil
2. Le tableau affiche tous les lots par ordre de date décroissante
3. Utiliser les filtres pour affiner la recherche :
   - **Filtrer par matière :** Sélectionner une matière première
   - **Filtrer par date :** Sélectionner une date spécifique
   - **Rechercher :** Taper un numéro de lot (recherche partielle)
4. Cliquer sur "Réinitialiser les filtres" pour tout effacer
5. Bouton "Nouveau lot" disponible pour ajouter rapidement un lot

## API Endpoints

### GET /api/lots
Récupère tous les lots enregistrés

**Réponse :**
```json
{
  "success": true,
  "data": [
    {
      "date": "2024-01-15",
      "matierePremiere": "farine",
      "numeroLot": "LOT-2024-001",
      "quantite": "25 kg"
    }
  ]
}
```

### POST /api/lots
Ajoute un nouveau lot

**Requête :**
```json
{
  "matierePremiere": "farine",
  "numeroLot": "LOT-2024-001",
  "quantite": "25 kg"
}
```

**Réponse :**
```json
{
  "success": true,
  "data": {
    "date": "2024-01-15",
    "matierePremiere": "farine",
    "numeroLot": "LOT-2024-001",
    "quantite": "25 kg"
  }
}
```

## Gestion des Données

- Les données sont stockées dans `data/lots.csv`
- Le fichier CSV est créé automatiquement au premier enregistrement
- Format CSV : `date,matiere_premiere,numero_lot,quantite`
- Les virgules dans les données sont échappées correctement
- Le fichier CSV est exclu du versioning Git (voir `.gitignore`)

## Développement

### Scripts Disponibles
```bash
npm run dev      # Démarrer en mode développement
npm run build    # Compiler pour la production
npm run start    # Démarrer en mode production
npm run lint     # Vérifier le code avec ESLint
```

### TypeScript
Le projet utilise TypeScript en mode strict avec les types suivants :
- `MatierePremiere` : Types de matières premières
- `Lot` : Structure d'un lot complet
- `LotFormData` : Données du formulaire
- `ApiResponse<T>` : Format de réponse de l'API

## Sécurité

- Validation des données côté client et serveur
- Échappement des valeurs CSV pour éviter les injections
- Gestion des erreurs complète
- Messages d'erreur clairs sans exposer les détails techniques

## Améliorations Futures

- Export des données (Excel, PDF)
- Édition/suppression de lots
- Historique des modifications
- Authentification utilisateur
- Notifications par email
- Dashboard avec statistiques
- Base de données (PostgreSQL/MySQL)

## Licence

MIT
