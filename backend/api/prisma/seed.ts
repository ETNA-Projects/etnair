// prisma/seed.ts
import {
  PrismaClient,
  propertytype,
  listingstatus, 
  bookingstatus,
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
    createdAt: Date | null;
    createdBy: number | null;
    updatedAt: Date | null;
    updatedBy: number | null;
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
    profilePicture: string | null;
  }> = [];

  for (let i = 0; i < 100; i++) {
    const plainPassword = faker.internet.password();
    const hashedPassword = await bcrypt.hash(plainPassword, SALT_ROUNDS);
    const user = await prisma.users.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: hashedPassword,
        profilePicture: faker.image.avatar(),
        createdAt: faker.date.between({ from: '2024-01-01', to: '2024-12-31' })
      },
    });
    // Ajouter 1 utilisateur sur 10 à la liste
    if (i % 10 === 0) {
      users.push(user);
    }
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
          userId: user.id,
          roleId: role.id,
        },
      });
    }
  }
  console.log('Rôles assignés aux utilisateurs');

  // 4. Créer les listings
  const listings: Array<{
    id: number;
    userId: number;
    title: string;
    description: string | null;
    price: Decimal | null;
    status: string | null;
    address: string | null;
    city: string | null;
    country: string | null;
    propertytype: string | null;
    area: Decimal | null;
    capacity: number | null;
  }> = [];

  for (const user of users) {
    for (let j = 0; j < faker.number.int({ min: 1, max: 10 }); j++) {
      const listing = await prisma.listings.create({
        data: {
          userId: user.id,
          title: faker.lorem.words(3),
          description: faker.lorem.paragraph(),
          price: parseFloat(
            faker.number
              .float({ min: 100, max: 1000, fractionDigits: 2 })
              .toString()
          ),
          status: 'published' as listingstatus, // Assurez-vous que ce statut existe dans votre ENUM
          address: faker.location.street(),
          city: faker.location.city(),
          country: faker.location.country(),
          propertytype: faker.helpers.arrayElement([
            'apartment',
            'house',
            'studio',
          ]) as propertytype,
          area: parseFloat(
            faker.number
              .float({ min: 20, max: 200, fractionDigits: 2 })
              .toFixed(2)
          ),
          capacity: faker.number.int({ min: 1, max: 10 }),
          // Optionnel: vous pouvez attribuer createdBy et updatedBy si nécessaire
          createdAt: faker.date.between({ from: '2024-01-01', to: '2024-12-31' }),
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
          listingId: listing.id,
          url: faker.image.url(),
          description: faker.lorem.sentence(),
          order: k + 1,
          // Optionnel: vous pouvez attribuer createdBy et updatedBy si nécessaire
        },
      });
    }
  }
  console.log('Images des listings créées');

  // 6. Créer les bookings
  for (const listing of listings) {
    const numberOfBookings = faker.number.int({ min: 1, max: 5 });
    for (let m = 0; m < numberOfBookings; m++) {
      // Sélectionner un utilisateur aléatoire (différent du propriétaire)
      const bookingUser = faker.helpers.arrayElement(
        users.filter((u) => u.id !== listing.userId)
      );

      // Générer les dates en s'assurant que endDate > startDate
      var startDate = faker.date.future();
      // Ajoute une durée aléatoire entre 1 et 14 jours
      var endDate = new Date(startDate);
      endDate.setDate(
        endDate.getDate() + faker.number.int({ min: 1, max: 14 })
      );

      await prisma.bookings.create({
        data: {
          startDate: startDate,
          endDate: endDate,
          userId: bookingUser.id,
          listingId: listing.id,
          status: faker.helpers.arrayElement([
            'confirmed',
            'pending',
            'cancelled',
          ]) as bookingstatus,
          // Optionnel: vous pouvez attribuer createdBy et updatedBy si nécessaire
        },
      });

      //Créer des bookings avant la date de début pour faire des données postérieures
      startDate = faker.date.past();
      endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + faker.number.int({ min: 1, max: 14 }));
      await prisma.bookings.create({
        data: {
          startDate: startDate,
          endDate: endDate,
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
        users.filter((u) => u.id !== listing.userId)
      );

      await prisma.reviews.create({
        data: {
          content: faker.lorem.paragraph(),
          rating: faker.number.int({ min: 1, max: 5 }),
          userId: reviewUser.id,
          listingId: listing.id,
          // Optionnel: vous pouvez attribuer createdBy et updatedBy si nécessaire
          createdAt: faker.date.between({ from: '2024-01-01', to: '2024-12-31' }),
        },
      });
    }
  }
  console.log('Reviews créés');

  // 8. Créer les disponibilités
  for (const listing of listings) {
    const numberOfAvailabilities = 3;
    for (let o = 0; o < numberOfAvailabilities; o++) {
      // Générer les dates en s'assurant que endDate > startDate
      const startDate = faker.date.future();
      // Ajoute une durée aléatoire entre 1 et 14 jours
      const endDate = new Date(startDate);
      endDate.setDate(
        endDate.getDate() + faker.number.int({ min: 1, max: 14 })
      );
      await prisma.availability.create({
        data: {
          listingId: listing.id,
          startDate: startDate,
          endDate: endDate,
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
