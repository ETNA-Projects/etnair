# Utiliser une image de base Node.js
FROM node:22.11.0

# Définir le répertoire de travail dans le conteneur
WORKDIR /usr/src/app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances (y compris TypeScript et ts-node localement)
RUN npm install

# Copier tout le reste du code dans le conteneur
COPY . .
COPY prisma ./prisma/


# Copier le script wait-for-it.sh dans le conteneur
RUN chmod +x ./wait-for-it.sh

# Générer le client Prisma
RUN npx prisma generate


# Exposer le port utilisé par l'application
EXPOSE 3000

# Démarrer l'application et exécuter les migrations au démarrage

CMD ["sh", "-c", "./wait-for-it.sh db:5432 -- npx prisma migrate deploy && npx prisma db seed && npm run dev"]

# SI MIGRATION
# CMD ["sh", "-c", "./wait-for-it.sh db:5432 -- npx prisma migrate reset --force && npx prisma db seed && npm run dev"]
