-- Validation du format de l'email
ALTER TABLE "Utilisateurs" 
  ADD CONSTRAINT email_format 
  CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- Validation de la cohérence des dates de réservation (date de début avant la date de fin)
ALTER TABLE "Reservations" 
  ADD CONSTRAINT date_coherence 
  CHECK (date_debut < date_fin);

-- Assurer l'unicité de l'email dans la table Utilisateurs
ALTER TABLE "Utilisateurs" 
  ADD CONSTRAINT unique_email 
  UNIQUE ("email");

-- Assurer l'unicité du titre de l'annonce pour éviter les doublons
ALTER TABLE "Annonces" 
  ADD CONSTRAINT unique_titre_annonce 
  UNIQUE ("titre");


-- Rendre le nom et l'email de l'utilisateur obligatoires
ALTER TABLE "Utilisateurs"
  ALTER COLUMN "nom" SET NOT NULL,
  ALTER COLUMN "email" SET NOT NULL;

-- Rendre le prix de l'annonce obligatoire
ALTER TABLE "Annonces"
  ALTER COLUMN "prix" SET NOT NULL;


-- Assurer que le prix de l'annonce est positif
ALTER TABLE "Annonces" 
  ADD CONSTRAINT prix_positif 
  CHECK (prix > 0);

-- Assurer que la capacité du bien est un entier positif
ALTER TABLE "Biens" 
  ADD CONSTRAINT capacite_positif 
  CHECK (capacite > 0);

-- Assurer que la note dans les commentaires est entre 1 et 5
ALTER TABLE "Commentaires" 
  ADD CONSTRAINT note_entre_1_5 
  CHECK (note >= 1 AND note <= 5);


-- Assurer que la date de début de disponibilité est dans le futur
--ALTER TABLE "Annonces" 
--  ADD CONSTRAINT date_disponible_future 
--  CHECK (date_disponible_start >= CURRENT_DATE);

-- Assurer que la date de fin de disponibilité est après la date de début
ALTER TABLE "Annonces" 
  ADD CONSTRAINT date_disponible_coherence 
  CHECK (date_disponible_end > date_disponible_start);


-- Lorsque l'utilisateur est supprimé, supprimer ses biens, annonces, réservations et commentaires associés
ALTER TABLE "Biens" 
  ADD CONSTRAINT fk_utilisateur_id
  FOREIGN KEY ("utilisateur_id")
  REFERENCES "Utilisateurs" ("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

-- Lorsque l'annonce est supprimée, supprimer les réservations et commentaires associés
ALTER TABLE "Reservations" 
  ADD CONSTRAINT fk_annonce_id
  FOREIGN KEY ("annonce_id")
  REFERENCES "Annonces" ("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;


-- Empêcher la suppression d'un utilisateur s'il a des réservations
ALTER TABLE "Reservations" 
  ADD CONSTRAINT fk_utilisateur_id_check
  FOREIGN KEY ("utilisateur_id")
  REFERENCES "Utilisateurs" ("id")
  ON DELETE RESTRICT;


-- Assurer qu'un bien existe avant qu'une annonce soit créée
ALTER TABLE "Annonces" 
  ADD CONSTRAINT fk_bien_existe 
  FOREIGN KEY ("bien_id")
  REFERENCES "Biens" ("id")
  ON DELETE RESTRICT;