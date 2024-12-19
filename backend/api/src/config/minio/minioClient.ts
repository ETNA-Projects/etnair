import { Client } from 'minio';

// Configuration de MinIO
const minioClient = new Client({
  endPoint: 'minio.etnair.website', // Adresse de votre serveur MinIO
  useSSL: false, // Si MinIO utilise SSL
  accessKey: 'admin',
  secretKey: 'adminadmin',
});

export default minioClient;
