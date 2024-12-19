import { AuthService } from "../../src/services/AuthService";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

jest.mock('bcryptjs');
jest.mock('jsonwebtoken');
jest.mock('../../src/models/index', () => {
    const mockPrisma = {
        users: {
            findUnique: jest.fn(),
            create: jest.fn(),
        count: jest.fn(),
    },
    refreshToken: {
        count: jest.fn(), // Ajout du mock pour refreshToken.count
        create: jest.fn(),
    },
    };
    return { PrismaClient: jest.fn(() => mockPrisma) };
});

import { PrismaClient } from '../../src/models/index';
import { count } from "console";

const prisma = require('../../src/models/index').PrismaClient();

const authService = new AuthService();

describe('AuthService', () => {

    beforeEach(() => {
        jest.clearAllMocks();
         // Sauvegarder le comportement original de console.error
    });
    

    describe('register', () => {
        it('devrait enregistrer un nouvel utilisateur et retourner un token', async () => {
            const mockUser = { id: 1, name: 'John Doe', email: 'john@example.com', password: 'hashedPassword' };
            prisma.users.findUnique = jest.fn().mockResolvedValue(null);
            bcrypt.hash = jest.fn().mockResolvedValue('hashedPassword');
            prisma.users.create = jest.fn().mockResolvedValue(mockUser);
            jwt.sign = jest.fn().mockReturnValue('token');

            const result = await authService.register('John Doe', 'john@example.com', 'password');

            expect(prisma.users.findUnique).toHaveBeenCalledWith({ where: { email: 'john@example.com' } });
            expect(bcrypt.hash).toHaveBeenCalledWith('password', 10);
            expect(prisma.users.create).toHaveBeenCalledWith({
            data: {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'hashedPassword',
            },
            });
            expect(jwt.sign).toHaveBeenCalledWith({ sub: 1 }, expect.any(String), { expiresIn: '7D' });
            expect(result).toEqual({
            message: 'Utilisateur enregistré avec succès',
            accessToken: 'token',
            refreshToken: 'token',
            user: {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
            },
            });
        });

        it('devrait lancer une erreur si l\'email est déjà utilisé', async () => {
            prisma.users.findUnique = jest.fn().mockResolvedValue({ id: 1, email: 'john@example.com' });

            await expect(authService.register('John Doe', 'john@example.com', 'password')).rejects.toThrow('Cet email est déjà utilisé.');
        });
    });

    describe('login', () => {
        it('devrait authentifier un utilisateur et retourner un token', async () => {
            const mockUser = { id: 1, email: 'john@example.com', password: 'hashedPassword', userRoles: [] };
            prisma.users.findUnique = jest.fn().mockResolvedValue(mockUser);
            bcrypt.compare = jest.fn().mockResolvedValue(true);
            jwt.sign = jest.fn().mockReturnValue('token');

            const result = await authService.login('john@example.com', 'password');

            expect(prisma.users.findUnique).toHaveBeenCalledWith({
                where: { email: 'john@example.com' },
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
            expect(bcrypt.compare).toHaveBeenCalledWith('password', 'hashedPassword');
            expect(jwt.sign).toHaveBeenCalledWith({ sub: 1 }, expect.any(String), { expiresIn: '7D' });
            expect(result).toEqual({
                message: 'Authentification réussie',
                accessToken: 'token',
                refreshToken: 'token',
                user: mockUser,
            });
        });

        it('devrait lancer une erreur si l\'email est incorrect', async () => {
            prisma.users.findUnique = jest.fn().mockResolvedValue(null);

            await expect(authService.login('john@example.com', 'password')).rejects.toThrow('Email ou mot de passe incorrect.');
        });

        it('devrait lancer une erreur si le mot de passe est incorrect', async () => {
            const mockUser = { id: 1, email: 'john@example.com', password: 'hashedPassword', userRoles: [] };
            prisma.users.findUnique = jest.fn().mockResolvedValue(mockUser);
            bcrypt.compare = jest.fn().mockResolvedValue(false);

            await expect(authService.login('john@example.com', 'password')).rejects.toThrow('Email ou mot de passe incorrect.');
        });
    });

    describe('verifyToken', () => {
        it('devrait vérifier un token valide', () => {
            const decoded = { sub: 1 };
            jwt.verify = jest.fn().mockReturnValue(decoded);

            const result = authService.verifyToken('token');

            expect(jwt.verify).toHaveBeenCalledWith('token', expect.any(String));
            expect(result).toEqual(decoded);
        });

        it('devrait retourner une erreur pour un token invalide', () => {
            jwt.verify = jest.fn().mockImplementation(() => {
                throw new Error('Token invalide ou expiré');
            });

            const result = authService.verifyToken('invalidToken');

            expect(jwt.verify).toHaveBeenCalledWith('invalidToken', expect.any(String));
            expect(result).toEqual({ error: 'Token invalide ou expiré' });
        });
    });
});