import Annonce from './annonce.interface';
import BienImpl from './bien.model';
import CommentaireImpl from './commentaire.model';
import ReservationImpl from './reservation.model';

class AnnonceImpl implements Annonce {
  id: number;
  titre: string;
  description: string;
  Biens: BienImpl;
  Commentaires: CommentaireImpl[];
  Reservations: ReservationImpl[];

  constructor(
    id: number,
    titre: string,
    description: string,
    Biens: BienImpl,
    Commentaires: CommentaireImpl[],
    Reservations: ReservationImpl[],

  ) {
    this.id = id;
    this.titre = titre;
    this.description = description;
    this.Biens = Biens;
    this.Commentaires = Commentaires;
    this.Reservations = Reservations;
  }
}

export default AnnonceImpl;
