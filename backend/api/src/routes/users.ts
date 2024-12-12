// routes/users.js
import express from 'express';
import multer from 'multer';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Importer le contrôleur des utilisateurs
import {
  getFilteredUsers,
  getUserByToken,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  updateProfilePicture,
  deleteProfilePicture,
} from '../controllers/usersController';

// Définir les routes pour les utilisateurs
router.get('/', getUsers); // Route pour obtenir tous les utilisateurs
router.get('/search', getFilteredUsers);
router.get('/currentUser', getUserByToken); // Route pour obtenir les informations de l'utilisateur avec le token
router.get('/:id', getUserById); // Route pour obtenir un utilisateur par ID
router.put('/:id', updateUser); // Route pour mettre à jour un utilisateur
router.delete('/:id', deleteUser); // Route pour supprimer un utilisateur
router.post('/:id/images', upload.single('image'), updateProfilePicture); // Route pour mettre à jour la photo de profil d'un utilisateur
router.delete('/:id/images', deleteProfilePicture); // Route pour supprimer la photo de profil d'un utilisateur
module.exports = router;
