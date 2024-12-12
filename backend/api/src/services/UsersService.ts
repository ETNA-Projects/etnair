import { UsersRepository } from '../repositories/UsersRepository';
const fs = require('fs');
const path = require('path');

export class UsersService {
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
