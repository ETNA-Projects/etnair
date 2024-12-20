import { UsersRepository } from '../repositories/UsersRepository';
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

import minioClient from '../config/minio/minioClient';
import { Users } from '../models/index';

async function generatePresignedUrl(objectName: string): Promise<string> {
  const bucketName = 'etnair-bucket';
  const expirySeconds = 60 * 60;

  return await minioClient.presignedGetObject(
    bucketName,
    objectName,
    expirySeconds
  );
}

export class UsersService {
  private repository: UsersRepository;
  constructor() {
    this.repository = new UsersRepository();
  }

  async getProfilePictureObjectName(userId: number): Promise<string | null> {
    const user = await this.repository.getUserById(userId);
    return user?.profilePicture || null;
  }

  async getFilteredUsers({
    page,
    limit,
    sort,
    order,
    filters,
  }: {
    page: number;
    limit: number;
    sort: string;
    order: string;
    filters: any;
  }) {
    // Validation des valeurs numériques
    if (isNaN(page) || isNaN(limit)) {
      throw new Error(
        'Les valeurs de page et de limite doivent être numériques.'
      );
    }

    // Validation des valeurs de tri
    const validSortFields = ['name', 'email', 'createdAt'];
    if (!validSortFields.includes(sort)) {
      throw new Error(
        `Le champ de tri doit être l'un des suivants: ${validSortFields.join(
          ', '
        )}`
      );
    }

    // Validation de l'ordre de tri
    if (order !== 'asc' && order !== 'desc') {
      throw new Error("L'ordre de tri doit être 'asc' ou 'desc'.");
    }

    // Appel au repository pour récupérer les utilisateurs filtrés
    return this.repository.getFiltered({
      page,
      limit,
      sort,
      order,
      filters: filters,
    });
  }

  async getAllUsers(): Promise<Users[]> {
    const users: Users[] = await this.repository.getAllUsers();

    // Générer les URLs présignées pour chaque utilisateur
    return await Promise.all(
      users.map(async (user: Users) => {
        if (user.profilePicture) {
          user.profilePicture = await generatePresignedUrl(
            user.profilePicture
          );
        }
        return user;
      })
    );
  }

  async getUserById(id: number) {
    const user = await this.repository.getUserById(id);
    if (user && user.profilePicture) {
      user.profilePicture = await generatePresignedUrl(user.profilePicture);
    }
    return user;
  }

  async updateUser(id: number, data: any, image?: Express.Multer.File) {

    try{
      // Si l'image est fournie, la mettre à jour
      if (image) {
        await this.updateProfilePicture(id, image);
      }
      return this.repository.updateUser(id, data);
    }catch(error){
      console.error(
        `Error uploading profile picture for user ${id}:`,
        error
      );
      throw new Error('Failed to upload profile picture.');
    }

  }

  async updateProfilePicture(
    userId: number,
    profilePicture: Express.Multer.File
  ) {
    const bucketName = 'etnair-bucket';
    const objectName = `profile-pictures/${userId}_profile_${Date.now()}.jpg`;

    try {
      // Upload du fichier vers MinIO
      await minioClient.putObject(
        bucketName,
        objectName,
        profilePicture.buffer,
        profilePicture.size,
        {
          'Content-Type': profilePicture.mimetype,
        }
      );

      console.log(`Profile picture uploaded: ${objectName}`);

      // Mettre à jour le chemin de l'image dans la base de données
      await this.repository.updateProfilePicture(userId, objectName);

      // Générer l'URL présignée
      const presignedUrl = await generatePresignedUrl(objectName);
      return presignedUrl;
    } catch (error) {
      console.error(
        `Error uploading profile picture for user ${userId}:`,
        error
      );
      throw new Error('Failed to upload profile picture.');
    }
  }

  async deleteUser(id: number) {
    return this.repository.deleteUser(id);
  }

  async deleteProfilePicture(id: number) {
    const objectName = await this.getProfilePictureObjectName(id);

    if (objectName) {
      try {

        // Supprimer l'objet de MinIO
        await minioClient.removeObject('etnair-bucket', objectName);
        console.log(`Profile picture deleted: ${objectName}`);

        // Mettre à jour la base de données
        await this.repository.deleteProfilePicture(id);
        return { message: 'Profile picture deleted successfully.' };
      } catch (error) {
        console.error(`Error deleting profile picture for user ${id}:`, error);
        throw new Error('Failed to delete profile picture.');
      }
    } else {
      throw new Error('No profile picture found for this user.');
    }
  }

  async changePassword(userId: number, newPassword: string) {
    var cryptPassword = await bcrypt.hash(newPassword, 10);
    return this.repository.changePassword(userId, cryptPassword);
  }
}
