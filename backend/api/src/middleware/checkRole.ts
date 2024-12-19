import { Request, Response, NextFunction } from 'express';
import { UsersRepository } from '../repositories/UsersRepository';

const usersRepository = new UsersRepository();

export const checkRole = (roles: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(403).json({ message: "Accès non autorisé" });
            }

            const user = await usersRepository.getUserById(userId);
            const userRole = user?.userRoles[0]?.role.name;

            if (!userRole || !roles.includes(userRole)) {
                return res.status(403).json({ message: "Accès non autorisé" });
            }

            next();
        } catch (error) {
            return res.status(500).json({ message: "Erreur serveur" });
        }
    };
};