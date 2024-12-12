import ImageBien from "./imageBien.interface";

export default interface Bien {
    id: number;
    utilisateur_id: number;
    nom: string;
    description: string;
    adresse: string;
    ville: string;
    pays: string;
    type_logement: string;
    surface: string;
    capacite: number;
    ImagesBiens: ImageBien[];
  }
  