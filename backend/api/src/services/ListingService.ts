import { ListingRepository } from '../repositories/listingRepository';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { listing_status, property_type } from '../models/index';


export class ListingService {
    private repository: ListingRepository;

    constructor() {
        this.repository = new ListingRepository();
    }

    async getAllListings() {
        return this.repository.getAll();
    }

    async getListingById(id: number) {
        return this.repository.getById(id);
    }

    async createListing(data: {
        title: string;
        description: string;
        address: string;
        city: string;
        country: string;
        property_type: property_type;
        area: number;
        capacity: number;
        price: number;
        available_from: Date;
        available_until: Date;
        created_by: number;
        status: listing_status;
        images: Array<{
            url: string;
            description?: string;
            order?: number;
          }>;

        
    }) {
        return this.repository.create(data);
    }

    async updateListing(data: {
        title: string;
        description: string;
        address: string;
        city: string;
        country: string;
        property_type: property_type;
        area: number;
        capacity: number;
        price: number;
        available_from: Date;
        available_until: Date;
        created_by: number;
        status: listing_status;
        images: Array<{
            url: string;
            description?: string;
            order?: number;
          }>;

        
    }) {
        return this.repository.create(data);
    }
    async deleteListing(id: number) {
         // Supprimer l'image du serveur
    fs.unlinkSync(
        path.join(__dirname, '../images/',`${id}`)
      );
        return this.repository.delete(id);
    }

    async addImageToListing(listing_id: number, image: Express.Multer.File, user_creation: number) {
        try {
            console.log(user_creation);
            const uuid = uuidv4();
            // Construire le chemin du répertoire d'enregistrement
            const imageDirectory = path.join(__dirname, '../images/listings/', `${listing_id}`);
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
            return this.repository.addImage(listing_id, imagePath, user_creation);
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
