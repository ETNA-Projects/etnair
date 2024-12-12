// Fichier de test Jest pour authController.ts

import { jest } from '@jest/globals';
import * as authController from '../../src/controllers/authController';
import { Request, Response } from 'express';
import { AuthService } from '../../src/services/AuthService';

describe('module authController', () => {
    it('devrait avoir des exports valides', () => {
        expect(Object.keys(authController)).not.toHaveLength(0);
    });

    // Fichier de test Jest pour authController.ts


    jest.mock('../../src/services/AuthService');

    describe('module authController', () => {
        let req: Partial<Request>;
        let res: Partial<Response>;
        let next: jest.Mock;

        beforeEach(() => {
            req = {};
            res = {
                status: jest.fn().mockReturnThis() as unknown as (code: number) => Response,
                json: jest.fn() as unknown as (body: any) => Response
            };
            next = jest.fn();
        });

        it('devrait avoir des exports valides', () => {
            expect(Object.keys(authController)).not.toHaveLength(0);
        });

        describe('register', () => {
            it('devrait retourner 201 et les données de l\'utilisateur en cas de succès', async () => {
                req.body = { name: 'John Doe', email: 'john@example.com', password: 'password123' };
                const mockRegister = jest.spyOn(AuthService.prototype, 'register')
                    .mockResolvedValue({ message: "Utilisateur enregistré avec succès", 
                        token: 'some-token', 
                        user: { id: 1, name: 'John Doe', email: 'john@example.com' } 
                    });

                await authController.register(req as Request, res as Response);

                expect(mockRegister).toHaveBeenCalledWith('John Doe', 'john@example.com', 'password123');
                expect(res.status).toHaveBeenCalledWith(201);
                expect(res.json).toHaveBeenCalledWith({
                    message: "Utilisateur enregistré avec succès",
                    token: 'some-token',
                    user: { id: 1, name: 'John Doe', email: 'john@example.com' }
                });
            });

            it('devrait retourner 400 et un message d\'erreur en cas d\'échec', async () => {
                req.body = { name: 'John Doe', email: 'john@example.com', password: 'password123' };
                const mockRegister = jest.spyOn(AuthService.prototype, 'register').mockRejectedValue(
                    new Error('Cet email est déjà utilisé.'));

                await authController.register(req as Request, res as Response);

                expect(mockRegister).toHaveBeenCalledWith('John Doe', 'john@example.com', 'password123');
                expect(res.status).toHaveBeenCalledWith(400);
                expect(res.json).toHaveBeenCalledWith({error: "Cet email est déjà utilisé." });
            });
        });

        describe('login', () => {
            it('devrait retourner 200 et les données de l\'utilisateur en cas de succès', async () => {
                req.body = { email: 'john@example.com', password: 'password123' };
                const mockLogin = jest.spyOn(AuthService.prototype, 'login').mockResolvedValue({
                    message: 'Login successful',
                    token: 'some-token',
                    user: {
                        id: 1,
                        email: 'john@example.com',
                        name: 'John Doe',
                        password: null,
                        profile_picture: null,
                        created_at: null,
                        created_by: null,
                        updated_at: null,
                        updated_by: null,
                        userRoles: [{ role: { name: null } }]
                    }
                });

                await authController.login(req as Request, res as Response);

                expect(mockLogin).toHaveBeenCalledWith('john@example.com', 'password123');
                expect(res.status).toHaveBeenCalledWith(200);
                expect(res.json).toHaveBeenCalledWith({ 
                    message: 'Login successful',
                    token: 'some-token',
                    user: {
                        id: 1,
                        email: 'john@example.com',
                        name: 'John Doe',
                        password: null,
                        profile_picture: null,
                        created_at: null,
                        created_by: null,
                        updated_at: null,
                        updated_by: null,
                        userRoles: [{ role: { name: null } }]
                    }
                });
            }
                
                );
            

            it('devrait retourner 400 et un message d\'erreur en cas d\'échec', async () => {
                req.body = { email: 'john@example.com', password: 'password123' };
                const mockLogin = jest.spyOn(AuthService.prototype, 'login').mockRejectedValue(new Error('Login failed'));

                await authController.login(req as Request, res as Response);

                expect(mockLogin).toHaveBeenCalledWith('john@example.com', 'password123');
                expect(res.status).toHaveBeenCalledWith(400);
                expect(res.json).toHaveBeenCalledWith({ error: 'Login failed' });
            });
        });

        describe('logout', () => {
            it('devrait retourner 200 et un message de succès', async () => {
                await authController.logout(req as Request, res as Response);

                expect(res.status).toHaveBeenCalledWith(200);
                expect(res.json).toHaveBeenCalledWith({ message: 'Déconnexion réussie' });
            });
        });
    });
});

