// authRoutes.ts
import express from 'express';
import { register, login, logout } from '../controllers/authController';

const router = express.Router();

// Importer le contrôleur des utilisateurs
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

module.exports = router;

