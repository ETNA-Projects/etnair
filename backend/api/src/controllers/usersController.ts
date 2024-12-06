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
      res.status(500).json({ error: "Erreur de récupération de l'utilisateur pour l'id : {" + id +"}"  });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
};

const updateUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { nom, email, mot_de_passe, image_profil } = req.body;

  if (isNaN(Number(id))) {
    res.status(400).json({ error: "L'id doit être un nombre" });
    return;
  }

  if (!nom && !email && !mot_de_passe && !image_profil) {
    res.status(400).json({ error: "Le corps de la requête ne peut pas être vide" });
    return;
  }

  const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware
  const user_modification = user.id;
  const date_modification = new Date();

  const updateData: any = {
    user_modification
  };

  if (nom !== undefined) updateData.nom = nom;
  if (email !== undefined) updateData.email = email;
  if (mot_de_passe !== undefined) updateData.mot_de_passe = mot_de_passe;
  if (image_profil !== undefined) updateData.image_profil = image_profil;

  try {
    res.json({ message: 'Utilisateur mis à jour avec succès', data: JSON.parse(await utilisateursService.updateUser(Number(id), updateData)) });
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

const updateProfilePicture = async (req: Request, res: Response): Promise<void> => {
  const image = req.file;


  if (!image) {
    res.status(400).json({ error: "Le corps de la requête ne peut pas être vide" });
    return;
  }

  const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware

  

  try {
    res.json({ message: 'Image de profil mise à jour avec succès', data: JSON.parse(await utilisateursService.updateProfilePicture(Number(user.id), image.path)) });
  } catch (error) {
    if (error instanceof Error) {
      console.error("Erreur lors de la mise à jour de l'image de profil de l'utilisateur:", error.message);
      res.status(500).json({ error: "Erreur lors de la mise à jour de l'image de profil de l'utilisateur :" + error.message });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
}

const deleteUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  if (isNaN(Number(id))) {
    res.status(400).json({ error: "L'id doit être un nombre" });
    return;
  }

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

const getUserByToken = async (req: Request, res: Response): Promise<void> => {
  const userID = (req as any).user.id;

  try {
    const user = await utilisateursService.getUserById(userID);
    if (user) {
      res.json(JSON.parse(user));
    } else {
      res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error("Erreur lors de la récupération de l'utilisateur:", error.message);
      res.status(500).json({ error: "Erreur de récupération de l'utilisateur pour l'id : {" + userID +"}"  });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
}

const deleteProfilePicture = async (req: Request, res: Response): Promise<void> => {
  const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware
  try {
    res.json({ message: 'Image de profil supprimée avec succès', data: JSON.parse(await utilisateursService.deleteProfilePicture(Number(user.id))) });
  } catch (error) {
    if (error instanceof Error) {
      console.error("Erreur lors de la suppression de l'image de profil de l'utilisateur:", error.message);
      res.status(500).json({ error: "Erreur lors de la suppression de l'image de profil de l'utilisateur :" + error.message });
    } else {
      console.error('Erreur inconnue:', error);
      res.status(500).json({ error: 'Erreur inconnue' });
    }
  }
}


export { getUsers, getUserById, updateUser, deleteUser, getUserByToken, updateProfilePicture, deleteProfilePicture};
