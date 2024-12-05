import { UtilisateursRepository } from '../repositories/UtilisateursRepository';

export class UtilisateursService {
  private repository: UtilisateursRepository;

  constructor() {
    this.repository = new UtilisateursRepository();
  }

  async getAllUsers() {
    return this.repository.getAllUtilisateurs();
  }

  async getUserById(id: number) {
    return this.repository.getUtilisateurById(id);
  }

  async createUser(nom: string, email: string, mot_de_passe?: string, user_creation?: number) {
    return this.repository.createUtilisateur({
      nom,
      email,
      mot_de_passe,
      user_creation,
    });
  }

  async updateUser(id: number, data: any) {
    return this.repository.updateUtilisateur(id, data);
  }

  async deleteUser(id: number) {
    return this.repository.deleteUtilisateur(id);
  }
}
