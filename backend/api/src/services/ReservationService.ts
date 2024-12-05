import { ReservationRepository } from '../repositories/ReservationRepository';


export class ReservationService {
  private repository: ReservationRepository;

  constructor() {
    this.repository = new ReservationRepository();
  }

  async getAllReservations() {
    return this.repository.getAll();
  }

  async getReservationById(id: number) {
    return this.repository.getById(id);
  }

  async createReservation(annonce_id: number, utilisateur_id: number, date_debut: Date, date_fin: Date, statut: "confirm_e" | "annul_e", user_creation?: number) {
    return this.repository.create({
      annonce_id,
      utilisateur_id,
      date_debut,
      date_fin,
      statut,
      user_creation,
    });
  }

  async updateReservation(id: number, data: any) {
    return this.repository.update(id, data);
  }

  async deleteReservation(id: number) {
    return this.repository.delete(id);
  }

  async getMyReservations(utilisateur_id: number) {
    return this.repository.getMyReservations(utilisateur_id);
  }

    async searchReservationsWithFilters(query: string, page: number, limit: number, sortBy: string, order: 'asc' | 'desc', filters: any) {
        return this.repository.searchWithFilters(query, page, limit, sortBy, order, filters);
    }
}