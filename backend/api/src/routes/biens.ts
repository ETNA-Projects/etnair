// routes/users.js
import express from 'express';
import multer from 'multer';

const upload = multer({ dest: 'uploads/' });

const router = express.Router();

// Importer le contrôleur des utilisateurs
const biensController = require('../controllers/biensController');

// Définir les routes pour les biens
router.get('/', biensController.getBiens);
router.get('/:id', biensController.getBienById);
router.post('/', biensController.createBien);
router.put('/:id', biensController.updateBien);
router.delete('/:id', biensController.deleteBien);
router.post('/:id/images', upload.single('image'), biensController.addImageToBien);
router.delete('/:id/images/:imageId', biensController.deleteImageFromBien);
module.exports = router;
