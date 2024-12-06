import { UtilisateursRepository } from '../repositories/UtilisateursRepository';
const fs = require('fs');
const path = require('path');

export class UtilisateursService {
  private repository: UtilisateursRepository;

  constructor() {
    this.repository = new UtilisateursRepository();
  }

  async getAllUsers() {
    return this.repository.getAllUtilisateurs();
  }

  async getUserById(id: number) {
    return this.repository.getUtilisateurById(id);
  }

  async createUser(nom: string, email: string, mot_de_passe?: string, user_creation?: number) {
    return this.repository.createUtilisateur({
      nom,
      email,
      mot_de_passe,
      user_creation,
    });
  }

  async updateUser(id: number, data: any) {
    return this.repository.updateUtilisateur(id, data);
  }

  async updateProfilePicture(id: number, image_profil: string) {
    const imageDir = path.join(__dirname, '../images/profile');
    if (!fs.existsSync(imageDir)) {
      fs.mkdirSync(imageDir, { recursive: true });
    }

    const imagePath = path.join(imageDir, `${id}_profile.jpg`);
    await new Promise<void>((resolve, reject) => {
      fs.copyFile(image_profil, imagePath, (err: any) => {
          if (err) reject(err);
          else resolve();
      });
  }); // Vérifier et créer le répertoire cible si nécessaire
    
 // Copier le fichier depuis son emplacement temporaire vers le répertoire final
 
    return this.repository.updateProfilePicture(id, imagePath);
  }

  async deleteUser(id: number) {
    return this.repository.deleteUtilisateur(id);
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
