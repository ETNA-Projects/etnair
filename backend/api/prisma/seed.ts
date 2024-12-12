// prisma/seed.ts
import {
  PrismaClient,
  property_type,
  listing_status,
  booking_status,
} from '../src/models/index';
import { faker } from '@faker-js/faker';
const bcrypt = require('bcryptjs');
import { Decimal } from '../src/models/runtime/library';

const prisma = new PrismaClient();
const SALT_ROUNDS = 10;

async function seedDatabase() {
  console.log('Commencez le seed de la base de données...');

  // 1. Créer les rôles
  const roles = ['admin', 'user', 'owner'];
  const createdRoles: Array<{
    id: number;
    name: string | null;
    created_at: Date | null;
    created_by: number | null;
    updated_at: Date | null;
    updated_by: number | null;
  }> = [];

  for (const roleName of roles) {
    const role = await prisma.roles.upsert({
      where: { name: roleName },
      update: {},
      create: {
        name: roleName,
      },
    });
    createdRoles.push(role);
  }
  console.log('Rôles créés');

  // 2. Créer les utilisateurs
  const users: Array<{
    id: number;
    name: string;
    email: string;
    password: string;
    profile_picture: string | null;
  }> = [];

  for (let i = 0; i < 10; i++) {
    const plainPassword = faker.internet.password();
    const hashedPassword = await bcrypt.hash(plainPassword, SALT_ROUNDS);
    const user = await prisma.users.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: hashedPassword,
        profile_picture: faker.image.avatar(),
      },
    });
    users.push(user);
  }
  console.log('Utilisateurs créés');

  // 3. Assigner des rôles aux utilisateurs
  for (const user of users) {
    // Chaque utilisateur reçoit 1 à 2 rôles aléatoires
    const shuffledRoles = faker.helpers.shuffle(createdRoles);
    const rolesToAssign = shuffledRoles.slice(
      0,
      faker.number.int({ min: 1, max: 2 })
    );

    for (const role of rolesToAssign) {
      await prisma.userRole.create({
        data: {
          user_id: user.id,
          role_id: role.id,
        },
      });
    }
  }
  console.log('Rôles assignés aux utilisateurs');

  // 4. Créer les listings
  const listings: Array<{
    id: number;
    user_id: number;
    title: string;
    description: string | null;
    price: Decimal | null;
    status: string | null;
    address: string | null;
    city: string | null;
    country: string | null;
    property_type: string | null;
    area: Decimal | null;
    capacity: number | null;
  }> = [];

  for (const user of users) {
    for (let j = 0; j < 3; j++) {
      const listing = await prisma.listings.create({
        data: {
          user_id: user.id,
          title: faker.lorem.words(3),
          description: faker.lorem.paragraph(),
          price: parseFloat(
            faker.number
              .float({ min: 100, max: 1000, fractionDigits: 2 })
              .toString()
          ),
          status: 'published' as listing_status, // Assurez-vous que ce statut existe dans votre ENUM
          address: faker.location.street(),
          city: faker.location.city(),
          country: faker.location.country(),
          property_type: faker.helpers.arrayElement([
            'apartment',
            'house',
            'studio',
          ]) as property_type,
          area: parseFloat(
            faker.number
              .float({ min: 20, max: 200, fractionDigits: 2 })
              .toFixed(2)
          ),
          capacity: faker.number.int({ min: 1, max: 10 }),
          // Optionnel: vous pouvez attribuer created_by et updated_by si nécessaire
        },
      });
      listings.push(listing);
    }
  }
  console.log('Listings créés');

  // 5. Créer les images pour les listings
  for (const listing of listings) {
    const numberOfImages = faker.number.int({ min: 1, max: 5 });
    for (let k = 0; k < numberOfImages; k++) {
      await prisma.listingImages.create({
        data: {
          listing_id: listing.id,
          url: faker.image.url(),
          description: faker.lorem.sentence(),
          order: k + 1,
          // Optionnel: vous pouvez attribuer created_by et updated_by si nécessaire
        },
      });
    }
  }
  console.log('Images des listings créées');

  // 6. Créer les bookings
  for (const listing of listings) {
    const numberOfBookings = faker.number.int({ min: 1, max: 2 });
    for (let m = 0; m < numberOfBookings; m++) {
      // Sélectionner un utilisateur aléatoire (différent du propriétaire)
      const bookingUser = faker.helpers.arrayElement(
        users.filter((u) => u.id !== listing.user_id)
      );

      // Générer les dates en s'assurant que end_date > start_date
      const startDate = faker.date.future();
      // Ajoute une durée aléatoire entre 1 et 14 jours
      const endDate = new Date(startDate);
      endDate.setDate(
        endDate.getDate() + faker.number.int({ min: 1, max: 14 })
      );

      await prisma.bookings.create({
        data: {
          start_date: startDate,
          end_date: endDate,
          user_id: bookingUser.id,
          listing_id: listing.id,
          status: faker.helpers.arrayElement([
            'confirmed',
            'pending',
            'cancelled',
          ]) as booking_status,
          // Optionnel: vous pouvez attribuer created_by et updated_by si nécessaire
        },
      });
    }
  }
  console.log('Bookings créés');

  // 7. Créer les reviews
  for (const listing of listings) {
    const numberOfReviews = faker.number.int({ min: 1, max: 5 });
    for (let n = 0; n < numberOfReviews; n++) {
      // Sélectionner un utilisateur aléatoire (différent du propriétaire)
      const reviewUser = faker.helpers.arrayElement(
        users.filter((u) => u.id !== listing.user_id)
      );

      await prisma.reviews.create({
        data: {
          content: faker.lorem.paragraph(),
          rating: faker.number.int({ min: 1, max: 5 }),
          user_id: reviewUser.id,
          listing_id: listing.id,
          // Optionnel: vous pouvez attribuer created_by et updated_by si nécessaire
        },
      });
    }
  }
  console.log('Reviews créés');

  // 8. Créer les disponibilités
  for (const listing of listings) {
    const numberOfAvailabilities = 3;
    for (let o = 0; o < numberOfAvailabilities; o++) {
      // Générer les dates en s'assurant que end_date > start_date
      const startDate = faker.date.future();
      // Ajoute une durée aléatoire entre 1 et 14 jours
      const endDate = new Date(startDate);
      endDate.setDate(
        endDate.getDate() + faker.number.int({ min: 1, max: 14 })
      );
      await prisma.availability.create({
        data: {
          listing_id: listing.id,
          start_date: startDate,
          end_date: endDate,
        },
      });
    }
  }
  console.log('Disponibilités créées');

  console.log('Base de données peuplée avec des données fictives !');
}

seedDatabase()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
