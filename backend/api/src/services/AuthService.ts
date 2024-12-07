const bcrypt = require('bcryptjs');
import jwt from 'jsonwebtoken';
import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

const SECRET_KEY = process.env.JWT_SECRET || 'Ckb3rhyfQwcp7dS0BLTkjrIQozDbfWmrGYmS1ULvGcs';
const TOKEN_EXPIRATION = '7D'; 

export class AuthService {
  async register(name: string, email: string, password: string) {
    // Vérifiez si l'utilisateur existe déjà
    const existingUser = await prisma.users.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new Error('Cet email est déjà utilisé.');
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création de l'utilisateur
    const newUser = await prisma.users.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // Génération du token
    const token = this.generateToken(newUser.id, newUser.email);

    return {
      message: 'Utilisateur enregistré avec succès',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
    };
  }

  async login(email: string, password: string) {
    // Recherche de l'utilisateur par email
    const user = await prisma.users.findUnique({ 
      where: { email },
      include: {
      UserRole_UserRole_user_idToUsers: {
        select: {
          Roles: {
            select: {
              name: true,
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
      password,
      user.password || ''
    ) || password == user.password;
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
