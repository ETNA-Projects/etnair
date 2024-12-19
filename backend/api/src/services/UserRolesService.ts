import { UserRolesRepository } from '../repositories/UserRolesRepository';

export class UserRolesService {
  private repository: UserRolesRepository;

  constructor() {
    this.repository = new UserRolesRepository();
  }

  async getAllRoles() {
    return this.repository.getAllUserRoles();
  }

  async getRoleById(userId: number, roleId: number) {
    return this.repository.getUserRoleById(userId, roleId);
  }

  async addRoleToUser(userId: number, roleId: number, createdBy?: number) {
    return this.repository.createUserRole({
      userId,
      roleId,
      createdBy,
    });
  }

  async updateUserRole(userId: number, roleId: number, data: any) {
    return this.repository.updateUserRole(userId, roleId, data);
  }

  async removeRoleFromUser(userId: number, roleId: number) {
    return this.repository.deleteUserRole(userId, roleId);
  }
}
