const bcrypt = require('bcryptjs');
import jwt from 'jsonwebtoken';
import { PrismaClient } from '../models/index';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

const ACCESS_TOKEN_SECRET =
  process.env.JWT_SECRET || 'Ckb3rhyfQwcp7dS0BLTkjrIQozDbfWmrGYmS1ULvGcs';
const ACCESS_TOKEN_EXPIRATION = process.env.JWT_EXPIRATION || '7D';

const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET as string;
const REFRESH_TOKEN_EXPIRATION = process.env.REFRESH_TOKEN_EXPIRATION || '7d';

const MAX_REFRESH_TOKENS = 5; // Connexions simultanées autorisées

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

    const accessToken = this.generateAccessToken(newUser.id);
    const refreshToken = this.generateRefreshToken(newUser.id);

    // Enregistrer le refreshToken dans la base de données
    await prisma.refreshToken.create({
      data: { token: refreshToken, userId: newUser.id },
    });

    return {
      message: 'Utilisateur enregistré avec succès',
      accessToken,
      refreshToken,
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
        userRoles: {
          select: {
            role: {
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
    const isPasswordValid =
      (await bcrypt.compare(password, user.password || '')) ||
      password == user.password;
    if (!isPasswordValid) {
      throw new Error('Email ou mot de passe incorrect.');
    }

    const existingTokens = await prisma.refreshToken.count({
      where: { userId: user.id },
    });

    if (existingTokens >= MAX_REFRESH_TOKENS) {
      // Trouver le plus ancien refresh token
      const oldestToken = await prisma.refreshToken.findFirst({
        where: { userId: user.id },
        orderBy: { createdAt: 'asc' },
      });

      if (oldestToken) {
        // Supprimer le plus ancien refresh token
        await prisma.refreshToken.delete({
          where: { id: oldestToken.id },
        });
      }
    }

    // Génération des tokens
    const accessToken = this.generateAccessToken(user.id);
    const refreshToken = this.generateRefreshToken(user.id);

    // Enregistrer le refreshToken dans la base de données
    await prisma.refreshToken.create({
      data: { token: refreshToken, userId: user.id },
    });

    return {
      message: 'Authentification réussie',
      user,
      accessToken,
      refreshToken,
    };
  }

  // Vérifier le Token
  verifyToken(token: string, isRefreshToken: boolean = false): any {
    try {
      const secret = isRefreshToken
        ? REFRESH_TOKEN_SECRET
        : ACCESS_TOKEN_SECRET;
      const decoded = jwt.verify(token, secret);
      return {
        valid: true,
        data: decoded,
      };
    } catch (error) {
      return { error: 'Token invalide ou expiré' };
    }
  }

  // Générer un Access Token
  private generateAccessToken(userId: number): string {
    const payload = { id: userId, jti: uuidv4() };
    return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
      expiresIn: ACCESS_TOKEN_EXPIRATION,
    });
  }

  // Générer un Refresh Token
  private generateRefreshToken(userId: number): string {
    const payload = { id: userId, jti: uuidv4() };
    return jwt.sign(payload, REFRESH_TOKEN_SECRET, {
      expiresIn: REFRESH_TOKEN_EXPIRATION,
    });
  }

  // Rafraîchir le token
  async refreshToken(token: string) {
    // Vérifier le refresh token
    const payload = this.verifyToken(token, true) as { id: number };

    const storedToken = await prisma.refreshToken.findUnique({
      where: { token },
    });
    if (!storedToken) {
      throw new Error('Refresh token invalide');
    }

    // Générer un nouveau access token
    const newAccessToken = this.generateAccessToken(payload.id);

    return { accessToken: newAccessToken };
  }

  // Logout : supprimer le refresh token
  async logout(token: string) {
    await prisma.refreshToken.deleteMany({ where: { token } });
  }
}
