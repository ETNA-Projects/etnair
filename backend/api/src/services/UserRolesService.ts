import { UserRolesRepository } from '../repositories/UserRolesRepository';

export class UserRolesService {
  private repository: UserRolesRepository;

  constructor() {
    this.repository = new UserRolesRepository();
  }

  async getAllRoles() {
    return this.repository.getAllUserRoles();
  }

  async getRoleById(user_id: number, role_id: number) {
    return this.repository.getUserRoleById(user_id, role_id);
  }

  async addRoleToUser(user_id: number, role_id: number, created_by?: number) {
    return this.repository.createUserRole({
      user_id,
      role_id,
      created_by,
    });
  }

  async updateUserRole(user_id: number, role_id: number, data: any) {
    return this.repository.updateUserRole(user_id, role_id, data);
  }

  async removeRoleFromUser(user_id: number, role_id: number) {
    return this.repository.deleteUserRole(user_id, role_id);
  }
}
