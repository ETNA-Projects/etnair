import { UsersRepository } from '../repositories/UsersRepository';
const fs = require('fs');
const path = require('path');

export class UsersService {
  async getFilteredUsers({ page, limit, sort, order, filters }: { page: number; limit: number; sort: string; order: string; filters: any; }) {
    // Validation des valeurs numériques
    if (isNaN(page) || isNaN(limit)) {
      throw new Error('Les valeurs de page et de limite doivent être numériques.');
    }

    // Validation des valeurs de tri
    const validSortFields = ['name', 'email', 'created_at'];
    if (!validSortFields.includes(sort)) {
      throw new Error(`Le champ de tri doit être l'un des suivants: ${validSortFields.join(', ')}`);
    }

    // Validation de l'ordre de tri
    if (order !== 'asc' && order !== 'desc') {
      throw new Error("L'ordre de tri doit être 'asc' ou 'desc'.");
    }

    // Application des filtres
    const filterConditions: any = {};
    for (const key in filters) {
      if (filters.hasOwnProperty(key)) {
        filterConditions[key] = filters[key];
      }
    }

    // Appel au repository pour récupérer les utilisateurs filtrés
    return this.repository.getFiltered({ page, limit, sort, order, filters: filterConditions });
  }
  private repository: UsersRepository;

  constructor() {
    this.repository = new UsersRepository();
  }

  async getAllUsers() {
    return this.repository.getAllUsers();
  }

  async getUserById(id: number) {
    return this.repository.getUserById(id);
  }
  
  async updateUser(id: number, data: any) {
    return this.repository.updateUser(id, data);
  }

  async updateProfilePicture(id: number, profile_picture: string) {
    const imageDir = path.join(__dirname, '../images/profile');
    if (!fs.existsSync(imageDir)) {
      fs.mkdirSync(imageDir, { recursive: true });
    }

    const imagePath = path.join(imageDir, `${id}_profile.jpg`);
    await new Promise<void>((resolve, reject) => {
      fs.copyFile(profile_picture, imagePath, (err: any) => {
          if (err) reject(err);
          else resolve();
      });
  }); // Vérifier et créer le répertoire cible si nécessaire
    
 // Copier le fichier depuis son emplacement temporaire vers le répertoire final
 
    return this.repository.updateProfilePicture(id, imagePath);
  }

  async deleteUser(id: number) {
    return this.repository.deleteUser(id);
  }

  async deleteProfilePicture(id: number) {

    const imagePath = await this.repository.getImagePath(id);

    if (fs.existsSync(imagePath)) {
      let newImagePath;
      let counter = 1;
      do {
      newImagePath = path.join(path.dirname(imagePath), `${id}_profile_deleted_${counter}.jpg`);
      counter++;
      } while (fs.existsSync(newImagePath));
      fs.renameSync(imagePath, newImagePath);
    }

    return this.repository.deleteProfilePicture(id);
  }
}
