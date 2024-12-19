const bcrypt = require('bcryptjs');
import jwt from 'jsonwebtoken';
import { PrismaClient } from '../models/index';
import { v4 as uuidv4 } from 'uuid';
import { sendEmail } from '../utils/email';
import { UsersService } from './UsersService';

const prisma = new PrismaClient();
const usersService = new UsersService();

const accessTokenSecret =
  process.env.JWT_SECRET || 'Ckb3rhyfQwcp7dS0BLTkjrIQozDbfWmrGYmS1ULvGcs';
const accessTokenExpiration = process.env.JWT_EXPIRATION || '7D';

const refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET || 'GEGg489er4g5r1g62rdf1g986re4g651sg26d468er';
const refreshTokenExpiration = process.env.REFRESH_TOKEN_EXPIRATION || '7d';
const resetTokenSecret = process.env.RESET_TOKEN_SECRET || 'GEGg489er4g5r1g62rdf1g986re4g651sg26d468er';
const resetTokenExpiration = process.env.RESET_TOKEN_EXPIRATION || '1h';
const maxRefreshTokens = 5; // Connexions simultanées autorisées

export class AuthService {
  async resetPassword(token: any, newPassword: any) {
    const payload = this.verifyToken(token, 'reset') as { data: { id: number } };
    const user = await usersService.getUserById(payload.data.id);
    if (!user) {
      return { error: 'Aucun utilisateur trouvé avec ce token' };
    }
      // Vérifier l'existence de l'utilisateur et du token
    const resetToken = await prisma.resetToken.findFirst({
      where: { userId: payload.data.id, token },
    });

    if (!resetToken) {
      return { error: 'Aucun token de réinitialisation trouvé pour cet utilisateur' };
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.users.update({ where: { id: user.id }, data: { password: hashedPassword } });
    await prisma.resetToken.deleteMany({ where: { userId: user.id } });

    return { message: 'Mot de passe réinitialisé avec succès' };
  }
  async forgotPassword(email: any) {
    const user = await prisma.users.findUnique({ where: { email } });
    if (!user) {
      throw new Error('Aucun utilisateur trouvé avec cet email');
    }

    
    // Générer un token de réinitialisation
    const resetToken = this.generateResetToken(user.id);
    // Enregistrer le token dans la base de données
    await prisma.resetToken.create({
      data: { token: resetToken, userId: user.id },
    });

    // Envoyer l'email de réinitialisation
    await sendEmail(user.email, resetToken);
    return resetToken;
  }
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

    if (existingTokens >= maxRefreshTokens) {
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
  verifyToken(token: string, type: 'access' | 'refresh' | 'reset' = 'access'): any {
    try {
      
      let secret: string;
      switch(type) {
        case 'access':
          secret = accessTokenSecret;
          break;
        case 'refresh':
          secret = refreshTokenSecret;
          break;
        case 'reset':
          secret = resetTokenSecret;
          break;
      }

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
    return jwt.sign(payload, accessTokenSecret, {
      expiresIn: accessTokenExpiration,
    });
  }

  // Générer un Refresh Token
  private generateRefreshToken(userId: number): string {
    const payload = { id: userId, jti: uuidv4() };
    return jwt.sign(payload, refreshTokenSecret, {
      expiresIn: refreshTokenExpiration,
    });
  }

  // Générer un token de réinitialisation
  private generateResetToken(userId: number): string {
    const payload = { id: userId, jti: uuidv4() };
    return jwt.sign(payload, resetTokenSecret, {
      expiresIn: resetTokenExpiration,
    });
  }

  // Rafraîchir le token
  async refreshToken(token: string) {
    // Vérifier le refresh token
    const payload = this.verifyToken(token, 'refresh') as { id: number };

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
