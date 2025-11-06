# Traçabilité des Lots - Boulangerie

Application web de traçabilité des lots de matières premières pour boulangerie, développée avec Next.js.

## Fonctionnalités

### Enregistrement de Lots
- Formulaire intuitif pour enregistrer un nouveau lot
- Sélection de la matière première (farine, œufs, sel, levure, beurre, eau, sucre)
- Saisie du numéro de lot (obligatoire)
- Saisie de la quantité (optionnelle)
- Date automatique (date du jour)
- Validation côté client
- Messages de succès/erreur clairs

### Consultation des Lots
- Tableau d'historique complet des lots enregistrés
- Tri automatique par date décroissante
- **Filtres disponibles :**
  - Par matière première
  - Par date (sélecteur de date)
  - Recherche par numéro de lot
- Interface responsive (mobile-first)
- Compteur de lots affichés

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
│   │       └── route.ts          # API GET/POST pour les lots
│   ├── components/
│   │   ├── LotForm.tsx            # Formulaire d'enregistrement
│   │   └── LotTable.tsx           # Tableau avec filtres
│   ├── types/
│   │   └── index.ts               # Types TypeScript
│   └── page.tsx                   # Page principale
├── data/
│   └── lots.csv                   # Données des lots (créé automatiquement)
└── docs/
    └── PRD.md                     # Spécifications du projet
```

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

### Enregistrer un Lot
1. Sélectionner la matière première dans le menu déroulant
2. Saisir le numéro de lot (ex: LOT-2024-001)
3. Optionnellement, saisir la quantité (ex: 25 kg)
4. Cliquer sur "Enregistrer"
5. Le formulaire se réinitialise automatiquement après succès

### Consulter et Filtrer les Lots
1. Le tableau affiche tous les lots par ordre de date décroissante
2. Utiliser les filtres pour affiner la recherche :
   - **Filtrer par matière :** Sélectionner une matière première
   - **Filtrer par date :** Sélectionner une date spécifique
   - **Rechercher :** Taper un numéro de lot (recherche partielle)
3. Cliquer sur "Réinitialiser les filtres" pour tout effacer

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
