import { UtilisateurRolesRepository } from '../repositories/UtilisateurRolesRepository';

export class UtilisateurRolesService {
  private repository: UtilisateurRolesRepository;

  constructor() {
    this.repository = new UtilisateurRolesRepository();
  }

  async getAllRoles() {
    return this.repository.getAllUtilisateurRoles();
  }

  async getRoleById(utilisateur_id: number, role_id: number) {
    return this.repository.getUtilisateurRoleById(utilisateur_id, role_id);
  }

  async addRoleToUtilisateur(utilisateur_id: number, role_id: number, user_creation?: number) {
    return this.repository.createUtilisateurRole({
      utilisateur_id,
      role_id,
      user_creation,
    });
  }

  async updateUtilisateurRole(utilisateur_id: number, role_id: number, data: any) {
    return this.repository.updateUtilisateurRole(utilisateur_id, role_id, data);
  }

  async removeRoleFromUtilisateur(utilisateur_id: number, role_id: number) {
    return this.repository.deleteUtilisateurRole(utilisateur_id, role_id);
  }
}
