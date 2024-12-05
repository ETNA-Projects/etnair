// routes/users.js
import express from 'express';

const router = express.Router();

// Importer le contrôleur des utilisateurs
import {
  getUserByToken,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from '../controllers/usersController';

// Définir les routes pour les utilisateurs
router.get('/', getUsers); // Route pour obtenir tous les utilisateurs
router.get('/currentUser', getUserByToken); // Route pour obtenir les informations de l'utilisateur avec le token
router.get('/:id', getUserById); // Route pour obtenir un utilisateur par ID
router.put('/:id', updateUser); // Route pour mettre à jour un utilisateur
router.delete('/:id', deleteUser); // Route pour supprimer un utilisateur
module.exports = router;
