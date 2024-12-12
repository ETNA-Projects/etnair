import Bien from './bien.interface';
import Commentaire from './commentaire.interface';
import Reservation from './reservation.interface';

export default interface Annonce {
  id: number;
  titre: string;
  description: string;
  Biens: Bien;
  Commentaires: Commentaire[];
  Reservations: Reservation[];
}
