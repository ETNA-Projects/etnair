import ImageBien from './imageBien.interface';

class ImageBienImpl implements ImageBien {
    id: number;
    bien_id: number;
    url: string;
    description: string;
    ordre: number;
    date_ajout: string;
    date_creation: string;
    user_creation: number;
    date_modification?: string;
    user_modification?: number;

    constructor(
        bien_id: number,
        url: string,
        description: string,
        ordre: number,
        date_ajout: string,
        date_creation: string,
        user_creation: number,
        id: number,
        date_modification?: string,
        user_modification?: number
    ) {
        this.id = id;
        this.bien_id = bien_id;
        this.url = url;
        this.description = description;
        this.ordre = ordre;
        this.date_ajout = date_ajout;
        this.date_creation = date_creation;
        this.user_creation = user_creation;
        this.date_modification = date_modification;
        this.user_modification = user_modification;
    }
}

export default ImageBienImpl;
