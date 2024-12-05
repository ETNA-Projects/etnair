import express from 'express';

const router = express.Router();

// Importer le contrôleur des utilisateurs
const userController = require('../controllers/userController');

router.get('/users', userController.register);
router.get('/users/:id', userController.getUser);
router.post('/users', userController.createUser);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

module.exports = router;

