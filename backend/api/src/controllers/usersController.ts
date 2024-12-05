import { Request, Response } from 'express';
import Utilisateur from '../models/Utilisateur';

const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await Utilisateur.getAll();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur de récupération des Utilisateurs' });
  }
};

const getUserById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const user = await Utilisateur.getById(Number(id));
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur de récupération de l'utilisateur" });
  }
};

const updateUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { nom, email, mot_de_passe, image_profil } = req.body;
  try {
    await Utilisateur.update(Number(id), {
      nom,
      email,
      mot_de_passe,
      image_profil,
    });
    res.json({ message: 'Utilisateur mis à jour avec succès' });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Erreur lors de la mise à jour de l'utilisateur" });
  }
};

const deleteUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    await Utilisateur.delete(Number(id));
    res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Erreur lors de la suppression de l'utilisateur" });
  }
};

export { getUsers, getUserById, updateUser, deleteUser };
