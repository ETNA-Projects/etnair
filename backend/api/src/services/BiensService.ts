import { BienRepository } from '../repositories/bienRepository';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';


export class BiensService {
    private repository: BienRepository;

    constructor() {
        this.repository = new BienRepository();
    }

    async getAllBiens() {
        return this.repository.getAll();
    }

    async getBienById(id: number) {
        return this.repository.getById(id);
    }

    async createBien(data: {
        utilisateur_id: number;
        nom: string;
        description: string;
        adresse: string;
        ville: string;
        pays: string;
        type_logement: string;
        surface: number;
        capacite: number;
        user_creation: number;
    }) {
        return this.repository.create(data);
    }

    async updateBien(id: number, data: {
        utilisateur_id?: number;
        nom?: string;
        description?: string;
        adresse?: string;
        ville?: string;
        pays?: string;
        type_logement?: string;
        surface?: number;
        capacite?: number;
        user_modification: number;
    }) {
        return this.repository.update(id, data);
    }

    async deleteBien(id: number) {
         // Supprimer l'image du serveur
    fs.unlinkSync(
        path.join(__dirname, '../images/',`${id}`)
      );
        return this.repository.delete(id);
    }

    async addImageToBien(bien_id: number, image: Express.Multer.File, user_creation: number) {
        try {
            console.log(user_creation);
            const uuid = uuidv4();
            // Construire le chemin du répertoire d'enregistrement
            const imageDirectory = path.join(__dirname, '../images/biens/', `${bien_id}`);
            const imagePath = path.join(imageDirectory, `${uuid}.jpg`);
    
            // Vérifier et créer le répertoire cible si nécessaire
            await fs.promises.mkdir(imageDirectory, { recursive: true });
    
            // Copier le fichier depuis son emplacement temporaire vers le répertoire final
            await new Promise<void>((resolve, reject) => {
                fs.copyFile(image.path, imagePath, (err) => {
                    if (err) reject(err);
                    else resolve();
                });
            });
    
            // Sauvegarder les informations de l'image dans la base de données
            return this.repository.addImage(bien_id, imagePath, user_creation);
        } catch (error) {
            console.error('Erreur lors de la sauvegarde de l\'image:', error);
            throw new Error('Impossible d\'enregistrer l\'image');
        }
    }

    async getPathImage(bien_id: number, imageId: number) {
        return this.repository.getPathImage(bien_id, imageId);
    }


    async deleteImageFromBien(bien_id: number, imageId: number) {
        try{

            const image = await this.repository.getPathImage(bien_id, imageId);
            const imagepath = image?.url;

            if (imagepath && fs.existsSync(imagepath)) {
                let newImagePath;
                let counter = 1;
                do {
                newImagePath = path.join(path.dirname(imagepath), `${path.basename(imagepath, path.extname(imagepath))}_deleted_${counter}${path.extname(imagepath)}`);
                counter++;
                } while (fs.existsSync(newImagePath));
                fs.renameSync(imagepath, newImagePath);
                        
            } else {
                throw new Error("Image path is null");
            }
        }
        catch(err){
            console.error("Image introuvable");
        }
        return this.repository.deleteImage(bien_id, imageId);
    }
}