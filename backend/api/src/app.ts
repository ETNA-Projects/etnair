// app.js
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import path from 'path';
const authRoutes = require('./routes/auth'); // Importer les routes d'authentification
const usersRoutes = require('./routes/users'); // Importer les routes des utilisateurs
const listingsRoutes = require('./routes/listings'); // Importer les routes des biens
const reviewsRoutes = require('./routes/reviews'); // Importer les routes des biens
const bookingsRoutes = require('./routes/bookings'); // Importer les routes des biens
import { authenticate } from './middleware/auth';

dotenv.config({ path: '../.env' }); // Charger les variables d'environnement à partir du fichier .env

const app = express();

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Middleware pour gérer les CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Middleware pour analyser les corps des requêtes en JSON
app.use(bodyParser.json());

// Middleware pour gérer les fichiers statiques
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Utiliser les routes des utilisateurs
app.use('/api/auth', authRoutes);
app.use('/api/users', authenticate, usersRoutes);
app.use('/api/listings', authenticate, listingsRoutes);
app.use('/api/reviews', authenticate, reviewsRoutes);
app.use('/api/bookings', authenticate, bookingsRoutes);

// Définir le port d'écoute de l'application
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
