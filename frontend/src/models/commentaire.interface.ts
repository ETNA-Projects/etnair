export default interface Commentaire {
    id: number;
    contenu: string;
    note: number;
    utilisateur_id: number;
    annonce_id: number;
    date_creation: string;
    user_creation: number;
    date_modification?: string;
    user_modification?: number;
}