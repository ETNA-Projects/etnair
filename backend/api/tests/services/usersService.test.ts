import { UsersService } from "../../src/services/UsersService";
import { UsersRepository } from "../../src/repositories/UsersRepository";

jest.mock('../../src/repositories/UsersRepository');

const mockRepository = new UsersRepository();
const usersService = new UsersService(mockRepository); // Injecter le mock ici

describe('UsersService', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getAllUsers', () => {
        it('devrait retourner tous les utilisateurs', async () => {
            const mockUsers = [{ id: 1 }, { id: 2 }];
            mockRepository.getAllUsers = jest.fn().mockResolvedValue(mockUsers);

            const result = await usersService.getAllUsers();

            expect(mockRepository.getAllUsers).toHaveBeenCalled();
            expect(result).toEqual(mockUsers);
        });
    });

    describe('getUserById', () => {
        it('devrait retourner un utilisateur par ID', async () => {
            const mockUser = { id: 1 };
            mockRepository.getUserById = jest.fn().mockResolvedValue(mockUser);

            const result = await usersService.getUserById(1);

            expect(mockRepository.getUserById).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockUser);
        });
    });

    describe('updateUser', () => {
        it('devrait mettre à jour un utilisateur', async () => {
            const mockUser = { id: 1 };
            const updateData = { name: 'John Doe' };
            mockRepository.updateUser = jest.fn().mockResolvedValue(mockUser);

            const result = await usersService.updateUser(1, updateData);

            expect(mockRepository.updateUser).toHaveBeenCalledWith(1, updateData);
            expect(result).toEqual(mockUser);
        });
    });

    describe('updateProfilePicture', () => {
        it('devrait mettre à jour la photo de profil d\'un utilisateur', async () => {
            const mockUser = { id: 1 };
            const profilePicturePath = './tests/services/1_profile_deleted_1.jpg';
            mockRepository.updateProfilePicture = jest.fn().mockResolvedValue(mockUser);

            const result = await usersService.updateProfilePicture(1, profilePicturePath);

            expect(mockRepository.updateProfilePicture).toHaveBeenCalledWith(1, expect.any(String));
            expect(result).toEqual(mockUser);
        });
    });

    describe('deleteUser', () => {
        it('devrait supprimer un utilisateur', async () => {
            const mockUser = { id: 1 };
            mockRepository.deleteUser = jest.fn().mockResolvedValue(mockUser);

            const result = await usersService.deleteUser(1);

            expect(mockRepository.deleteUser).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockUser);
        });
    });

    describe('deleteProfilePicture', () => {
        it('devrait supprimer la photo de profil d\'un utilisateur', async () => {
            const mockUser = { id: 1 };
            const imagePath = 'path/to/profile.jpg';
            mockRepository.getImagePath = jest.fn().mockResolvedValue(imagePath);
            mockRepository.deleteProfilePicture = jest.fn().mockResolvedValue(mockUser);

            const result = await usersService.deleteProfilePicture(1);

            expect(mockRepository.getImagePath).toHaveBeenCalledWith(1);
            expect(mockRepository.deleteProfilePicture).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockUser);
        });
    });

    describe('getFilteredUsers', () => {
        it('devrait retourner les utilisateurs filtrés', async () => {
            const mockUsers = [{ id: 1 }, { id: 2 }];
            const filters = { name: 'John' };
            mockRepository.getFiltered = jest.fn().mockResolvedValue(mockUsers);

            const result = await usersService.getFilteredUsers({ page: 1, limit: 10, sort: 'name', order: 'asc', filters });

            expect(mockRepository.getFiltered).toHaveBeenCalledWith({ page: 1, limit: 10, sort: 'name', order: 'asc', filters });
            expect(result).toEqual(mockUsers);
        });
    });
});