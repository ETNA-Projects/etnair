import pgPromise, { IDatabase, IMain } from 'pg-promise';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config({ path: '../.env' });

const pgp: IMain = pgPromise(); // Initialisation de pg-promise

// Convertir le port en nombre, avec une valeur par défaut si DB_PORT n'est pas défini
const dbPort: number = process.env.DB_PORT
  ? parseInt(process.env.DB_PORT, 10)
  : 5432;

// Créer la configuration de la base de données avec les variables d'environnement
const db: IDatabase<any> = pgp({
  host: process.env.DB_HOST,
  port: dbPort,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

export default db;
