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



# Compiler le code TypeScript (optionnel si vous ne souhaitez pas utiliser ts-node directement)
#RUN npx tsc

# Exposer le port utilisé par l'application
EXPOSE 3000

# Démarrer l'application avec ts-node ou le fichier JavaScript compilé
CMD ["npm", "run", "dev"]

#Si projet compiler
# CMD ["node", "dist/app.js"]
