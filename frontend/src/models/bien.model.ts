import Bien from './bien.interface';
import ImageBienImpl from './imageBien.model';

class BienImpl implements Bien {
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
  ImagesBiens: ImageBienImpl[];

  constructor(
    id: number,
    utilisateur_id: number,
    nom: string,
    description: string,
    adresse: string,
    ville: string,
    pays: string,
    type_logement: string,
    surface: string,
    capacite: number,
    ImagesBiens: ImageBienImpl[]
  ) {
    this.id = id;
    this.utilisateur_id = utilisateur_id;
    this.nom = nom;
    this.description = description;
    this.adresse = adresse;
    this.ville = ville;
    this.pays = pays;
    this.type_logement = type_logement;
    this.surface = surface;
    this.capacite = capacite;
    this.ImagesBiens = ImagesBiens;
  }
}

export default BienImpl;
