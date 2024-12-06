const bcrypt = require('bcryptjs');
import jwt from 'jsonwebtoken';
import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

const SECRET_KEY = process.env.JWT_SECRET || 'Ckb3rhyfQwcp7dS0BLTkjrIQozDbfWmrGYmS1ULvGcs';
const TOKEN_EXPIRATION = '7D'; 

export class AuthService {
  async register(nom: string, email: string, mot_de_passe: string) {
    // Vérifiez si l'utilisateur existe déjà
    const existingUser = await prisma.utilisateurs.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new Error('Cet email est déjà utilisé.');
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(mot_de_passe, 10);

    // Création de l'utilisateur
    const newUser = await prisma.utilisateurs.create({
      data: {
        nom,
        email,
        mot_de_passe: hashedPassword,
      },
    });

    // Génération du token
    const token = this.generateToken(newUser.id, newUser.email);

    return {
      message: 'Utilisateur enregistré avec succès',
      token,
      user: {
        id: newUser.id,
        nom: newUser.nom,
        email: newUser.email,
      },
    };
  }

  async login(email: string, mot_de_passe: string) {
    // Recherche de l'utilisateur par email
    const user = await prisma.utilisateurs.findUnique({ 
      where: { email },
      include: {
      UtilisateurRoles_UtilisateurRoles_utilisateur_idToUtilisateurs: {
        select: {
        Roles: {
          select: {
          nom: true,
          },
        },
        },
      },
      },
    });

    if (!user) {
      throw new Error('Email ou mot de passe incorrect.');
    }

    // Vérification du mot de passe
    const isPasswordValid = await bcrypt.compare(
      mot_de_passe,
      user.mot_de_passe || ''
    ) || mot_de_passe == user.mot_de_passe;
    if (!isPasswordValid) {
      throw new Error('Email ou mot de passe incorrect.');
    }

    // Génération du token
    const token = this.generateToken(user.id, user.email);

    return {
      message: 'Authentification réussie',
      token,
      user: {
        user
      },
    };
  }

  verifyToken(token: string) {
    try {
      // Vérification du token
      const decoded = jwt.verify(token, SECRET_KEY);
      return {
        valid: true,
        data: decoded,
      };
    } catch (error) {
      return {
        valid: false,
        error: 'Token invalide ou expiré',
      };
    }
  }

  private generateToken(id: number, email: string) {
    return jwt.sign(
      {
        id,
        email,
      },
      SECRET_KEY,
      { expiresIn: TOKEN_EXPIRATION }
    );
  }
}
