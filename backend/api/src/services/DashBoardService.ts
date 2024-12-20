import { BookingRepository } from '../repositories/BookingRepository';
import { ListingRepository } from '../repositories/listingRepository';
import { ReviewRepository } from '../repositories/reviewRepository';
import { UsersRepository } from '../repositories/UsersRepository';

export class DashboardService {
  private bookingRepository: BookingRepository;
  private listingRepository: ListingRepository;
  private reviewRepository: ReviewRepository;
  private usersRepository: UsersRepository;

  constructor() {
    this.bookingRepository = new BookingRepository();
    this.listingRepository = new ListingRepository();
    this.reviewRepository = new ReviewRepository();
    this.usersRepository = new UsersRepository();
  }

  // Analyse des réservations
  async getBookingsOverTime() {
    const reservations = JSON.parse(await this.bookingRepository.getAll());
    const reservationsParMois: { [key: string]: number } = {};
    const reservationsParTypeEtMois: { [key: string]: { [key: string]: number } } = {};
    var aujourdhui = new Date();
    var dernierJourDuMois = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth()+1, 0);
    const ilYaSixMois = new Date(dernierJourDuMois.getFullYear(), dernierJourDuMois.getMonth() - 6, dernierJourDuMois.getDate());

    reservations.forEach((reservation: any) => {
      const date = new Date(reservation.startDate);
      if (date >= ilYaSixMois && date <= dernierJourDuMois) {
        const moisAnnee = `${date.getMonth() + 1}/${date.getFullYear()}`;
        reservationsParMois[moisAnnee] = (reservationsParMois[moisAnnee] || 0) + 1;

        // Initialiser l'objet pour ce mois s'il n'existe pas
        if (!reservationsParTypeEtMois[moisAnnee]) {
          reservationsParTypeEtMois[moisAnnee] = {};
        }
        
        const typeLogement = reservation.listing?.propertytype || 'Non spécifié';
        reservationsParTypeEtMois[moisAnnee][typeLogement] = (reservationsParTypeEtMois[moisAnnee][typeLogement] || 0) + 1;
      }
    });

    // Trier les réservations par date (année puis mois)
    const reservationsTrieesParMois = Object.entries(reservationsParMois)
      .sort(([a], [b]) => {
        const [moisA, anneeA] = a.split('/').map(Number);
        const [moisB, anneeB] = b.split('/').map(Number);
        return anneeA - anneeB || moisA - moisB;
      })
      .map(([moisAnnee, nombre]) => ({
        moisAnnee: moisAnnee,
        nombreDeReservations: nombre,
        reservationsParType: reservationsParTypeEtMois[moisAnnee]
      }));

    return reservationsTrieesParMois;
  }

  async getBookingsByStatus() {
    const reservations = JSON.parse(await this.bookingRepository.getAll());
    const nombreParStatut: { [key: string]: number } = {
      confirmed: 0,
      pending: 0,
      cancelled: 0,
    };

    reservations.forEach((reservation: any) => {
      nombreParStatut[reservation.status]++;
    });

    return nombreParStatut;
  }

  // Analyse des logements
  async getTopBookedListings() {
    const reservations = JSON.parse(await this.bookingRepository.getAll());
    const nombreParLogement: { [key: number]: number } = {};

    reservations.forEach((reservation: any) => {
      nombreParLogement[reservation.listingId] = (nombreParLogement[reservation.listingId] || 0) + 1;
    });

    // Vérifier que les identifiants de logement sont valides
    const logementsValides = Object.entries(nombreParLogement).filter(([idLogement]) => !isNaN(Number(idLogement)));

    const logementsTries = logementsValides
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([idLogement]) => idLogement);

    const meilleursLogements = await Promise.all(
      logementsTries.map(async (idLogement) => {
        const logement = await this.listingRepository.getById(Number(idLogement));
        return logement;
      })
    );

    return meilleursLogements.filter(logement => logement !== null);
  }

  async getListingsByPropertyType() {
    const logements = await this.listingRepository.getAll();
    const nombreParTypeEtMois: { [key: string]: { [key: string]: number } } = {};

    logements.forEach((logement: any) => {
      const date = new Date(logement.createdAt);
      const moisAnnee = `${date.getMonth() + 1}/${date.getFullYear()}`;

      if (!nombreParTypeEtMois[moisAnnee]) {
        nombreParTypeEtMois[moisAnnee] = {};
      }

      nombreParTypeEtMois[moisAnnee][logement.propertytype] = 
        (nombreParTypeEtMois[moisAnnee][logement.propertytype] || 0) + 1;
    });

    // Trier par date année puis mois
    const nombreParTypeEtMoisTrie = Object.entries(nombreParTypeEtMois)
      .sort(([a], [b]) => {
        const [moisA, anneeA] = a.split('/').map(Number);
        const [moisB, anneeB] = b.split('/').map(Number);
        return anneeA - anneeB || moisA - moisB;
      })
      .slice(-6) // Prendre les 6 derniers mois
      .reduce((acc: { [key: string]: { [key: string]: number } }, [moisAnnee, nombre]) => {
        acc[moisAnnee] = nombre;
        return acc;
      }, {} as { [key: string]: { [key: string]: number } });

    return nombreParTypeEtMoisTrie;
  }

  // Analyse des avis
  async getAverageRatingOverTime() {
    const avis = await this.reviewRepository.getAll();
    const notesParMois: { [key: string]: { total: number; nombre: number } } = {};

    avis.forEach((avis: any) => {
      const date = new Date(avis.createdAt);
      const moisAnnee = `${date.getMonth() + 1}/${date.getFullYear()}`;
      
      if (!notesParMois[moisAnnee]) {
        notesParMois[moisAnnee] = { total: 0, nombre: 0 };
      }
      notesParMois[moisAnnee].total += avis.rating;
      notesParMois[moisAnnee].nombre++;
    });

    // Calculer la moyenne pour chaque mois
    const moyennesParMois: { [key: string]: number } = {};
    for (const [mois, donnees] of Object.entries(notesParMois)) {
      moyennesParMois[mois] = donnees.total / donnees.nombre;
    }

    //Trier par date année puis mois
    const moyennesParMoisTriees = Object.entries(moyennesParMois)
      .sort(([a], [b]) => {
        const [moisA, anneeA] = a.split('/').map(Number);
        const [moisB, anneeB] = b.split('/').map(Number);
        return anneeA - anneeB || moisA - moisB;
      })
      .map(([moisAnnee, note]) => ({ moisAnnee, note }));

    return moyennesParMoisTriees;
  }

  // Analyse des utilisateurs
  async getUserStatistics() {
    const utilisateurs = await this.usersRepository.getAllUsers();
    const reservations = JSON.parse(await this.bookingRepository.getAll());

    const reservationsParUtilisateur: { [key: number]: number } = {};
    reservations.forEach((reservation: any) => {
      reservationsParUtilisateur[reservation.userId] = (reservationsParUtilisateur[reservation.userId] || 0) + 1;
    });

    const moyenneReservationsParUtilisateur = Object.values(reservationsParUtilisateur).reduce((a, b) => a + b, 0) / utilisateurs.length;

    // Calculer le pourcentage d'évolution du nombre d'utilisateurs par rapport au mois précédent
    const moisActuel = new Date().getMonth() + 1;
    const anneeActuelle = new Date().getFullYear();
    const moisPrecedent = moisActuel === 1 ? 12 : moisActuel - 1;
    const anneePrecedente = moisActuel === 1 ? anneeActuelle - 1 : anneeActuelle;

    const utilisateursMoisPrecedent = utilisateurs.filter((utilisateur: any) => {
      const dateUtilisateur = new Date(utilisateur.createdAt);
      return dateUtilisateur.getMonth() + 1 === moisPrecedent && dateUtilisateur.getFullYear() === anneePrecedente;
    });

    const utilisateursMoisActuel = utilisateurs.filter((utilisateur: any) => {
      const dateUtilisateur = new Date(utilisateur.createdAt);
      return dateUtilisateur.getMonth() + 1 === moisActuel && dateUtilisateur.getFullYear() === anneeActuelle;
    });

    const tauxCroissanceUtilisateurs = utilisateursMoisPrecedent.length > 0 
      ? ((utilisateursMoisActuel.length - utilisateursMoisPrecedent.length) / utilisateursMoisPrecedent.length) * 100 
      : 0; // Si le mois précédent n'a pas d'utilisateurs, éviter la division par zéro

    return {
      nombreTotalUtilisateurs: utilisateurs.length,
      moyenneReservationsParUtilisateur,
      distributionReservations: reservationsParUtilisateur,
      tauxCroissanceUtilisateurs
    };
  }

  // Statistiques globales
  async getGlobalStatistics() {
    const [utilisateurs, reservations, logements, avis] = await Promise.all([
      this.usersRepository.getAllUsers(),
      JSON.parse(await this.bookingRepository.getAll()),
      await this.listingRepository.getAll(),
      await this.reviewRepository.getAll()
    ]);

    const moisActuel = new Date().getMonth()+1;
    const anneeActuelle = new Date().getFullYear();
    const moisPrecedent = moisActuel === 1 ? 12 : moisActuel - 1;

    const anneePrecedente = moisActuel === 1 ? anneeActuelle - 1 : anneeActuelle;

    const reservationsMoisActuel = reservations.filter((reservation: any) => {
      const dateReservation = new Date(reservation.startDate);
      return dateReservation.getMonth() + 1 === moisActuel && dateReservation.getFullYear() === anneeActuelle;
    });

   
    reservations.forEach((reservation: any) => {
      const dateReservation = new Date(reservation.startDate);
      if(dateReservation.getMonth() + 1 === moisActuel && dateReservation.getFullYear() === anneeActuelle){
        console.log(reservation.startDate);
      }
    });

    reservations.forEach((reservation: any) => {
      const dateReservation = new Date(reservation.startDate);
      if(dateReservation.getMonth() + 1 === moisPrecedent && dateReservation.getFullYear() === anneePrecedente){
        console.log(reservation.startDate);
      }
    });

    
    reservations.forEach((reservation: any) => {
      const dateReservation = new Date(reservation.startDate);
      if(dateReservation.getMonth() + 1 === moisActuel && dateReservation.getFullYear() === anneeActuelle){
        console.log(reservation.startDate);
      }
    });

    reservations.forEach((reservation: any) => {
      const dateReservation = new Date(reservation.startDate);
      if(dateReservation.getMonth() + 1 === moisPrecedent && dateReservation.getFullYear() === anneePrecedente){
        console.log(reservation.startDate);
      }
    });

    const nombreTotalUtilisateurs = utilisateurs.length;
    const nombreTotalReservations = reservations.length;
    const nombreTotalLogements = logements.length;
    const nombreTotalAvis = avis.length;
    const noteMoyenne = avis.reduce((acc: number, avis: any) => acc + avis.rating, 0) / avis.length;

    const utilisateursMoisActuel = utilisateurs.filter((utilisateur: any) => {
      const dateUtilisateur = new Date(utilisateur.createdAt);
      return dateUtilisateur.getMonth() + 1 === moisActuel && dateUtilisateur.getFullYear() === anneeActuelle;
    }).length;

    const logementsMoisActuel = logements.filter((logement: any) => {
      const dateLogement = new Date(logement.createdAt);
      return dateLogement.getMonth() + 1 === moisActuel && dateLogement.getFullYear() === anneeActuelle;
    }).length;

    const avisMoisActuel = avis.filter((avis: any) => {
      const dateAvis = new Date(avis.createdAt);
      return dateAvis.getMonth() + 1 === moisActuel && dateAvis.getFullYear() === anneeActuelle;
    }).length;

    const tauxCroissanceUtilisateurs = utilisateursMoisActuel;

    const tauxCroissanceReservations = (reservationsMoisActuel.length + reservations.length) / reservations.length;
    const tauxCroissanceLogements = (logementsMoisActuel + logements.length) / logements.length;
    const tauxCroissanceAvis = (avisMoisActuel + avis.length) / avis.length;

    return {
      nombreTotalUtilisateurs,
      nombreTotalReservations,
      nombreTotalLogements,
      nombreTotalAvis,
      noteMoyenne,
      tauxCroissanceUtilisateurs,
      tauxCroissanceReservations,
      tauxCroissanceLogements,
      tauxCroissanceAvis,
    };
  }
}