// app.js
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import path from 'path';
import authRoutes from './routes/auth'; // Importer les routes d'authentification
import usersRoutes from './routes/users'; // Importer les routes des utilisateurs
import listingsRoutes from './routes/listings'; // Importer les routes des biens
import reviewsRoutes from './routes/reviews'; // Importer les routes des biens
import bookingsRoutes from './routes/bookings'; // Importer les routes des biens
import dashboardRoutes from './routes/dashboard'; // Importer les routes du tableau de bord
import { authenticate } from './middleware/auth';
import { checkRole } from './middleware/checkRole';
import contactRoutes from './routes/contact';
dotenv.config({ path: '../.env' }); // Charger les variables d'environnement à partir du fichier .env

const app = express();

const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

// Configuration Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Documentation',
      version: '1.0.0',
      description: 'API auto-generated documentation',
    },
    servers: [{ url: 'http://localhost:3000/api/' }],
  },
  apis: ['./src/routes/*.ts'], // Path to your route files
};
const swaggerDocs = swaggerJsdoc(swaggerOptions);

// Export du fichier Swagger en JSON
app.get('/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerDocs);
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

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

app.use('/api/dashboard', [authenticate, checkRole(['admin'])], dashboardRoutes);
app.use('/api/contact', contactRoutes);
// Définir le port d'écoute de l'application
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
