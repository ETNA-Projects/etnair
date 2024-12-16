import { Request, Response } from 'express';
import { UsersService } from '../../src/services/UsersService';
import {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    getUserByToken,
    updateProfilePicture,
    deleteProfilePicture,
    getFilteredUsers,
} from '../../src/controllers/usersController';

jest.mock('../../src/services/UsersService');

const mockRequest = {} as Request;
const mockResponse = () => {
    const res = {} as Response;
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe('UsersController', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = mockRequest;
        res = mockResponse();
    });

    describe('getUsers', () => {
        it('devrait retourner 200 et les utilisateurs en cas de succès', async () => {
            const mockData = '[{ "id": 1, "name": "Utilisateur Test" }]';
            (UsersService.prototype.getAllUsers as jest.Mock).mockResolvedValue(mockData);

            await getUsers(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(JSON.parse(mockData));
        });

        it('devrait retourner 500 et un message d\'erreur en cas d\'erreur', async () => {
            const mockError = new Error('Erreur de base de données');
            (UsersService.prototype.getAllUsers as jest.Mock).mockRejectedValue(mockError);

            await getUsers(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: 'Erreur de récupération des Utilisateurs' });
        });
    });

    describe('getFilteredUsers', () => {
        it('devrait retourner 200 et les utilisateurs filtrés en cas de succès', async () => {
            const mockData = { data: [{ id: 1, name: 'Utilisateur Test' }], pagination: { total: 1, page: 1, limit: 10 } };
            (UsersService.prototype.getFilteredUsers as jest.Mock).mockResolvedValue(mockData);

            req.query = { page: '1', limit: '10', sort: 'created_at', order: 'desc', query: 'test' };

            await getFilteredUsers(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockData);
        });

        it('devrait retourner 500 et un message d\'erreur en cas d\'erreur', async () => {
            const mockError = new Error('Erreur de base de données');
            (UsersService.prototype.getFilteredUsers as jest.Mock).mockRejectedValue(mockError);

            await getFilteredUsers(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Erreur lors de la récupération des utilisateurs filtrés.',
                error: mockError.message,
            });
        });
    });

    describe('getUserById', () => {
        it('devrait retourner 200 et l\'utilisateur s\'il existe', async () => {
            const mockData = '{ "id": 1, "name": "Utilisateur Test" }';
            (UsersService.prototype.getUserById as jest.Mock).mockResolvedValue(mockData);

            req.params = { id: '1' };

            await getUserById(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(JSON.parse(mockData));
        });

        it('devrait retourner 404 si l\'utilisateur n\'existe pas', async () => {
            (UsersService.prototype.getUserById as jest.Mock).mockResolvedValue(null);

            req.params = { id: '1' };

            await getUserById(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: 'Utilisateur non trouvé' });
        });
    });

    describe('updateUser', () => {
        it('devrait mettre à jour l\'utilisateur avec succès', async () => {
            const mockData = '{ "id": 1, "name": "Utilisateur Mis à Jour" }';
            (UsersService.prototype.updateUser as jest.Mock).mockResolvedValue(mockData);

            req.params = { id: '1' };
            req.body = { nom: 'Utilisateur Mis à Jour' };
            (req as any).user = { id: 1 };

            await updateUser(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Utilisateur mis à jour avec succès',
                data: JSON.parse(mockData),
            });
        });

        it('devrait retourner 500 et un message d\'erreur en cas d\'erreur', async () => {
            const mockError = new Error('Erreur de base de données');
            (UsersService.prototype.updateUser as jest.Mock).mockRejectedValue(mockError);

            req.params = { id: '1' };
            req.body = { nom: 'Utilisateur Mis à Jour' };
            (req as any).user = { id: 1 };

            await updateUser(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                error: "Erreur lors de la mise à jour de l'utilisateur :" + mockError.message,
            });
        });
    });

    describe('updateProfilePicture', () => {
        it('devrait mettre à jour l\'image de profil avec succès', async () => {
            const mockData = '{ "id": 1, "profile_picture": "path/to/image.jpg" }';
            (UsersService.prototype.updateProfilePicture as jest.Mock).mockResolvedValue(mockData);

            req.file = { path: 'path/to/image.jpg' } as Express.Multer.File;
            (req as any).user = { id: 1 };

            await updateProfilePicture(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Image de profil mise à jour avec succès',
                data: JSON.parse(mockData),
            });
        });

        it('devrait retourner 400 si aucune image n\'est fournie', async () => {
            req.file = undefined;
            (req as any).user = { id: 1 };

            await updateProfilePicture(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: 'Le corps de la requête ne peut pas être vide' });
        });
    });

    describe('deleteUser', () => {
        it('devrait supprimer l\'utilisateur avec succès', async () => {
            (UsersService.prototype.deleteUser as jest.Mock).mockResolvedValue(undefined);

            req.params = { id: '1' };

            await deleteUser(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ message: 'Utilisateur supprimé avec succès' });
        });

        it('devrait retourner 500 et un message d\'erreur en cas d\'erreur', async () => {
            const mockError = new Error('Erreur de base de données');
            (UsersService.prototype.deleteUser as jest.Mock).mockRejectedValue(mockError);

            req.params = { id: '1' };

            await deleteUser(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Erreur lors de la suppression de l'utilisateur" });
        });
    });

    describe('getUserByToken', () => {
        it('devrait retourner 200 et l\'utilisateur s\'il existe', async () => {
            const mockData = '{ "id": 1, "name": "Utilisateur Test" }';
            (UsersService.prototype.getUserById as jest.Mock).mockResolvedValue(mockData);

            (req as any).user = { id: 1 };

            await getUserByToken(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(JSON.parse(mockData));
        });

        it('devrait retourner 404 si l\'utilisateur n\'existe pas', async () => {
            (UsersService.prototype.getUserById as jest.Mock).mockResolvedValue(null);

            (req as any).user = { id: 1 };

            await getUserByToken(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: 'Utilisateur non trouvé' });
        });
    });

    describe('deleteProfilePicture', () => {
        it('devrait supprimer l\'image de profil avec succès', async () => {
            const mockData = '{ "id": 1, "profile_picture": null }';
            (UsersService.prototype.deleteProfilePicture as jest.Mock).mockResolvedValue(mockData);

            (req as any).user = { id: 1 };

            await deleteProfilePicture(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Image de profil supprimée avec succès',
                data: JSON.parse(mockData),
            });
        });

        it('devrait retourner 500 et un message d\'erreur en cas d\'erreur', async () => {
            const mockError = new Error('Erreur de base de données');
            (UsersService.prototype.deleteProfilePicture as jest.Mock).mockRejectedValue(mockError);

            (req as any).user = { id: 1 };

            await deleteProfilePicture(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                error: "Erreur lors de la suppression de l'image de profil de l'utilisateur :" + mockError.message,
            });
        });
    });
});
