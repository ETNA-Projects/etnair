# ETNAir

Plateforme de location de logements entre particuliers, inspirée du modèle Airbnb. ETNAir permet aux utilisateurs de publier des annonces de location, de gérer leurs disponibilités, d'effectuer des réservations et de laisser des avis.

## Stack technique

### Frontend

- **Framework** : Next.js 15 (React 18)
- **Langage** : TypeScript
- **Style** : Tailwind CSS, CSS Modules
- **State management** : Redux Toolkit, React Query
- **UI** : Lucide React, React Icons, Headless UI
- **Graphiques** : ECharts

### Backend

- **Runtime** : Node.js
- **Framework** : Express.js
- **Langage** : TypeScript
- **ORM** : Prisma
- **Base de données** : PostgreSQL
- **Authentification** : JWT, bcrypt
- **Stockage fichiers** : MinIO
- **Documentation API** : Swagger
- **Emails** : Nodemailer

### Infrastructure

- **Conteneurisation** : Docker / Docker Compose
- **CI/CD** : GitLab CI
- **Administration BDD** : pgAdmin

## Fonctionnalités

- Inscription / connexion avec gestion des rôles
- Création et gestion d'annonces de location (images, descriptions, type de logement)
- Gestion des disponibilités et calendrier
- Système de réservation avec statuts (confirmée, en attente, annulée)
- Avis et notations sur les annonces
- Dashboard administrateur avec statistiques (réservations, utilisateurs, notes)
- Page de contact
- Blog
- Mot de passe oublié / réinitialisation

## Prérequis

- Node.js >= 18
- Docker & Docker Compose

## Installation

### Avec Docker (recommandé)

```bash
cd backend
docker-compose up -d
```

Cela démarre :

- L'API sur le port `3000`
- PostgreSQL
- pgAdmin

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Le frontend est accessible sur `http://localhost:4000`.

### Seeding de la base de données

```bash
cd backend/api
npm run seed
```

## Structure du projet

```
group-1046932/
├── backend/
│   ├── api/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── routes/
│   │   │   ├── services/
│   │   │   ├── repositories/
│   │   │   ├── models/          # Prisma schema & client
│   │   │   ├── middlewares/
│   │   │   └── utils/
│   │   └── prisma/
│   ├── db/
│   └── docker-compose.yml
├── frontend/
│   ├── src/
│   │   ├── app/                 # Pages Next.js (App Router)
│   │   ├── hoc/
│   │   └── types/
│   └── public/
└── .gitlab-ci.yml
```

## Scripts disponibles

### Backend

| Commande        | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Lancement en mode développement |
| `npm run start` | Lancement en production         |
| `npm run seed`  | Seed de la base de données      |
| `npm test`      | Exécution des tests             |

### Frontend

| Commande        | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Serveur de développement (port 4000) |
| `npm run build` | Build de production                  |
| `npm run lint`  | Linting ESLint                       |
