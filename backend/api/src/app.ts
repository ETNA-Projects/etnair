// app.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const usersRoutes = require('./routes/users'); // Importer les routes des utilisateurs
const authRoutes = require('./routes/auth'); // Importer les routes d'authentification
const biensRoutes = require('./routes/biens'); // Importer les routes des biens
const annoncesRoutes = require('./routes/annonces'); // Importer les routes des biens
const commentairesRoutes = require('./routes/commentaires'); // Importer les routes des biens

import { authMiddleware } from './middleware/auth';

dotenv.config({ path: '../.env' }); // Charger les variables d'environnement à partir du fichier .env

const app = express();

// Middleware pour gérer les CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Middleware pour analyser les corps des requêtes en JSON
app.use(bodyParser.json());

// Utiliser les routes des utilisateurs
app.use('/api/users', authMiddleware, usersRoutes);
app.use('/api/biens', authMiddleware, biensRoutes);
app.use('/api/annonces', authMiddleware, annoncesRoutes);
app.use('/api/auth', authRoutes);
//app.use('/api/commentaires', authMiddleware, commentairesRoutes);
app.use('/api/commentaires', commentairesRoutes);

// Définir le port d'écoute de l'application
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
