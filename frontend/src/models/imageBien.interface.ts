export default interface ImageBien {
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
}