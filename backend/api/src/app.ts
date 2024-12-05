// app.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth'); // Importer les routes d'authentification
const usersRoutes = require('./routes/users'); // Importer les routes des utilisateurs
const biensRoutes = require('./routes/biens'); // Importer les routes des biens
const annoncesRoutes = require('./routes/annonces'); // Importer les routes des biens
const commentairesRoutes = require('./routes/commentaires'); // Importer les routes des biens
const reservationsRoutes = require('./routes/reservations'); // Importer les routes des biens
import { authenticate } from './middleware/auth';
import { responseTransformer } from './middleware/responseTransformer';

dotenv.config({ path: '../.env' }); // Charger les variables d'environnement à partir du fichier .env

const app = express();

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


// Middleware pour gérer les CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Middleware pour analyser les corps des requêtes en JSON
app.use(bodyParser.json());

app.use(responseTransformer);


// Utiliser les routes des utilisateurs
app.use('/api/auth', authRoutes);
app.use('/api/users', authenticate, usersRoutes);
app.use('/api/biens', authenticate, biensRoutes);
app.use('/api/annonces', authenticate, annoncesRoutes);
app.use('/api/commentaires', authenticate, commentairesRoutes);
app.use('/api/reservations', authenticate, reservationsRoutes );

// Définir le port d'écoute de l'application
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


