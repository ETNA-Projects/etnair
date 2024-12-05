import { Request, Response } from 'express';
import { UtilisateursService } from '../services/UtilisateursService';

const utilisateursService = new UtilisateursService();

const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await utilisateursService.getAllUsers();
    res.json(JSON.parse(users));
  } catch (error) {
    if (error instanceof Error) {
      console.error('Erreur lors de la récupération des utilisateurs:', error.message);
      res.status(500).json({ error: 'Erreur de récupération des Utilisateurs' });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

const getUserById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const user = await utilisateursService.getUserById(Number(id));
    if (user) {
      res.json(JSON.parse(user));
    } else {
      res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error("Erreur lors de la récupération de l'utilisateur:", error.message);
      res.status(500).json({ error: "Erreur de récupération de l'utilisateur" });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

const updateUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { nom, email, mot_de_passe, image_profil } = req.body;

  const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware
  const user_modification = user.id;
  const date_modification = new Date();

  const updateData: any = {
    user_modification,
    date_modification,
  };

  if (nom !== undefined) updateData.nom = nom;
  if (email !== undefined) updateData.email = email;
  if (mot_de_passe !== undefined) updateData.mot_de_passe = mot_de_passe;
  if (image_profil !== undefined) updateData.image_profil = image_profil;

  try {
    
    res.json({ message: 'Utilisateur mis à jour avec succès', data:JSON.parse(await utilisateursService.updateUser(Number(id), updateData))});
  } catch (error) {
    if (error instanceof Error) {
      console.error("Erreur lors de la mise à jour de l'utilisateur:", error.message);
      res.status(500).json({ error: "Erreur lors de la mise à jour de l'utilisateur :" + error.message });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

const deleteUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    await utilisateursService.deleteUser(Number(id));
    res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (error) {
    if (error instanceof Error) {
      console.error("Erreur lors de la suppression de l'utilisateur:", error.message);
      res.status(500).json({ error: "Erreur lors de la suppression de l'utilisateur" });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

export { getUsers, getUserById, updateUser, deleteUser };
