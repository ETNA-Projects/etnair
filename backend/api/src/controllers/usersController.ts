import { Request, Response, RequestHandler } from 'express';
import { UsersService } from '../services/UsersService';
import { UsersRepository } from '../repositories/UsersRepository';
import { UserRolesService } from '../services/UserRolesService';

const usersService = new UsersService();
const userRolesService = new UserRolesService();
const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await usersService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    if (error instanceof Error) {
      console.error(
        'Erreur lors de la récupération des utilisateurs:',
        error.message
      );
      res
        .status(500)
        .json({ error: 'Erreur de récupération des Utilisateurs' });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue : ' + error });
    }
  }
};

const getUserById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const user = await usersService.getUserById(Number(id));
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(
        "Erreur lors de la récupération de l'utilisateur:",
        error.message
      );
      res.status(500).json({
        error:
          "Erreur de récupération de l'utilisateur pour l'id : {" + id + '}',
      });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

const updateUser = async (req: Request, res: Response): Promise<void> => {
  const user = (req as any).user;
  const data = req.body;

  try {
    res.status(200).json({
      message: 'Utilisateur mis à jour avec succès',
      data: JSON.parse(await usersService.updateUser(user.id, data)),
    });
  } catch (error) {
    if (error instanceof Error) {
      console.error(
        "Erreur lors de la mise à jour de l'utilisateur:",
        error.message
      );
      res.status(500).json({
        error:
          "Erreur lors de la mise à jour de l'utilisateur :" + error.message,
      });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

const updateProfilePicture = async (
  req: Request,
  res: Response
): Promise<void> => {
  const image = req.file;

  if (!image) {
    res
      .status(400)
      .json({ error: 'Le corps de la requête ne peut pas être vide' });
    return;
  }

  const user = (req as any).user;

  try {
    res.status(200).json({
      message: 'Image de profil mise à jour avec succès',
      data: await usersService.updateProfilePicture(user.id, image),
    });
  } catch (error) {
    if (error instanceof Error) {
      console.error(
        "Erreur lors de la mise à jour de l'image de profil de l'utilisateur:",
        error.message
      );
      res.status(500).json({
        error:
          "Erreur lors de la mise à jour de l'image de profil de l'utilisateur :" +
          error.message,
      });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

const deleteUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  try {
    await usersService.deleteUser(Number(id));
    res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
  } catch (error) {
    if (error instanceof Error) {
      console.error(
        "Erreur lors de la suppression de l'utilisateur:",
        error.message
      );
      res
        .status(500)
        .json({ error: "Erreur lors de la suppression de l'utilisateur" });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

const getUserByToken = async (req: Request, res: Response): Promise<void> => {
  const userId = (req as any).user.id;
  try {
    const user = await usersService.getUserById(userId);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(
        "Erreur lors de la récupération de l'utilisateur:",
        error.message
      );
      res.status(500).json({
        error:
          "Erreur de récupération de l'utilisateur pour l'id : {" +
          userId +
          '}',
      });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

const deleteProfilePicture = async (
  req: Request,
  res: Response
): Promise<void> => {
  const user = (req as any).user;
  try {
    res.status(200).json({
      message: 'Image de profil supprimée avec succès',
      data: await usersService.deleteProfilePicture(Number(user.id)),
    });
  } catch (error) {
    if (error instanceof Error) {
      console.error(
        "Erreur lors de la suppression de l'image de profil de l'utilisateur:",
        error.message
      );
      res.status(500).json({
        error:
          "Erreur lors de la suppression de l'image de profil de l'utilisateur :" +
          error.message,
      });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

// Changer le mot de passe
const changePassword = async (req: Request, res: Response) => {
  try {
    const { newPassword } = req.body || {};
    const user = (req as any).user;
    await usersService.changePassword(user.id, newPassword);
    res.status(200).json({ message: 'Mot de passe changé avec succès' });
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Une erreur est survenue lors du changement de mot de passe' });
    }
  }
};

const addRole = async (req: Request, res: Response) => {
  try{
    const { roleId } = req.body;
    const user = (req as any).user;
    
    // Vérifier si l'utilisateur a déjà ce rôle
    const userRoles = await userRolesService.getRoleById(roleId, user.id);
    console.log(userRoles);
    if (userRoles !== null) {
      res.status(400).json({ error: 'L\'utilisateur a déjà ce rôle' });
      return;
    }

    await userRolesService.addRoleToUser(user.id, roleId);
    res.status(200).json({ message: 'Rôle ajouté avec succès' });
  }catch(error){
    if (error instanceof Error) {
      res.status(500).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Une erreur est survenue lors de l\'ajout du rôle' });
    }
  }
};

const removeRole = async (req: Request, res: Response) => {
  try{
    const { roleId } = req.body;
    const user = (req as any).user;

    // Vérifier si l'utilisateur a vraiment ce rôle
    const userRoles = await userRolesService.getRoleById(roleId, user.id);
    if (userRoles === null) {
      res.status(400).json({ error: 'L\'utilisateur n\'a pas ce rôle' });
    } else {
      try {
        console.log(userRoles);
        console.log(user.id);
        console.log(roleId);
        await userRolesService.removeRoleFromUser(user.id, roleId);
        res.status(200).json({ message: 'Rôle supprimé avec succès' });
      } catch (error) {
        res.status(500).json({ error: 'Une erreur est survenue lors de la suppression du rôle' + error});
      }
    }

  }catch(error){
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Une erreur est survenue lors de la suppression du rôle' + error});
    }
  }
};


export {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserByToken,
  updateProfilePicture,
  deleteProfilePicture,
  changePassword,
  addRole,
  removeRole
};
