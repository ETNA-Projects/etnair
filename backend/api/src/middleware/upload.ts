// src/middleware/upload.ts

import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Fonction pour créer un stockage avec un dossier spécifique
const createStorage = (folder: string) => {
  return multer.diskStorage({
    destination: function (req, file, cb) {
      const dir = path.join(__dirname, `../uploads/${folder}`);
      // Créer le répertoire s'il n'existe pas
      fs.mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix =
        Date.now() +
        '-' +
        Math.round(Math.random() * 1e9) +
        path.extname(file.originalname);
      cb(null, uniqueSuffix);
    },
  });
};

// Filtre de fichiers pour n'accepter que les images
const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Veuillez télécharger uniquement des images.'));
  }
};

// Créer les middlewares Multer pour listings et users
const uploadListings = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const uploadUsers = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});


const canUploadUsers = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export { uploadListings, uploadUsers, canUploadUsers };
