// authController.ts
import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { tokenBlacklist } from '../middleware/tokenBlacklist';
import jwt from 'jsonwebtoken';
import db from '../config/db';
const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nom, email, mot_de_passe } = req.body;

    // Vérification des champs obligatoires
    if (!nom || !email || !mot_de_passe) {
      res.status(400).json({ message: 'Les champs nom, email et mot_de_passe sont obligatoires.' });
      return;
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await db.oneOrNone('SELECT * FROM "Utilisateurs" WHERE email = $1', [email]);
    if (existingUser) {
      res.status(400).json({ message: 'Cet email est déjà utilisé.' });
      return;
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(mot_de_passe, 10);

    // Créer l'utilisateur
    const date_creation = new Date();
    const user_creation = 1; // or you can use req.user.id if you have user info in the request

    await db.none(
      'INSERT INTO "Utilisateurs" (nom, email, mot_de_passe, date_creation, user_creation) VALUES ($1, $2, $3, $4, $5)',
      [nom, email, hashedPassword, date_creation, user_creation]
    );

    // Récupérer l'utilisateur nouvellement créé
    const newUser = await db.one('SELECT * FROM "Utilisateurs" WHERE email = $1', [email]);



    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      process.env.JWT_SECRET || "secret",
      {
        expiresIn: "1d",
      }
    );

    res.status(201).json({ token, message: 'Utilisateur inscrit avec succès.' });
  } catch (error: any) {
    res.status(500).json({ message: 'Erreur lors de l\'inscription.', error: error.message });
  }
};

const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    // Vérification des champs obligatoires
    if (!username || !password) {
       res.status(400).json({ message: 'Les champs username et password sont obligatoires.' });
       return;
    }

  // Récupérer l'utilisateur par son nom d'utilisateur ou son email
  const user = await db.oneOrNone('SELECT * FROM "Utilisateurs" WHERE email = $1', [username]);
  if (!user) {
    res.status(401).json({ message: 'Identifiants invalides.' });
    return;
  }

    // Vérifier le mot de passe
    const isPasswordValid = await bcrypt.compare(password, user.mot_de_passe) || password === user.mot_de_passe;
    if (!isPasswordValid) {
      res.status(401).json({ message: 'Identifiants invalides.' });
      return;
    }

    

    const token = jwt.sign(
      { _id: user.id, email: user.username },
      process.env.JWT_SECRET || "secret",
      {
        expiresIn: "1d",
      }
    );
 // send the response
 res.status(200).json({
  status: 200,
  success: true,
  message: "login success",
  access_token: token,
});  } catch (error: any) {
    res.status(500).json({ message: 'Erreur lors de la connexion.', error: error.message });
  }
};

const logout = async (req: Request, res: Response): Promise<void> => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token) {
    tokenBlacklist.add(token); // Ajoute le token à la blacklist
    res.status(200).json({ message: 'Déconnexion réussie.' });
  } else {
    res.status(400).json({ message: 'Token manquant.' });
  }
}

export { register, login, logout };