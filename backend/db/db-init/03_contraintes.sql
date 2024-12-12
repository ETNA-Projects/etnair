-- Validation du format de l'email
ALTER TABLE "Users" 
  ADD CONSTRAINT email_format 
  CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- Validation de la cohérence des dates de réservation (date de début avant la date de fin)
ALTER TABLE "Bookings" 
  ADD CONSTRAINT date_coherence 
  CHECK (start_date < end_date);

-- Assurer l'unicité de l'email dans la table Users
ALTER TABLE "Users" 
  ADD CONSTRAINT unique_email 
  UNIQUE ("email");

-- Assurer l'unicité du titre de l'annonce pour éviter les doublons
ALTER TABLE "Listings" 
  ADD CONSTRAINT unique_title 
  UNIQUE ("title", "user_id");

-- Rendre le nom et l'email de l'utilisateur obligatoires
ALTER TABLE "Users"
  ALTER COLUMN "name" SET NOT NULL,
  ALTER COLUMN "email" SET NOT NULL;

-- Rendre le prix de l'annonce obligatoire
ALTER TABLE "Listings"
  ALTER COLUMN "price" SET NOT NULL;

-- Assurer que le prix de l'annonce est positif
ALTER TABLE "Listings" 
  ADD CONSTRAINT price_positive 
  CHECK (price > 0);

-- Assurer que la capacité du bien est un entier positif
ALTER TABLE "Listings" 
  ADD CONSTRAINT capacity_positive 
  CHECK (capacity > 0);

-- Assurer que la note dans les commentaires est entre 1 et 5
ALTER TABLE "Reviews" 
  ADD CONSTRAINT rating_between_1_and_5 
  CHECK (rating >= 1 AND rating <= 5);

-- Assurer que la date de fin de disponibilité est après la date de début
ALTER TABLE "Listings" 
  ADD CONSTRAINT available_until_after_available_from 
  CHECK (available_until > available_from);

-- Lorsqu'une annonce est supprimée, supprimer les réservations et commentaires associés
ALTER TABLE "Bookings" 
  ADD CONSTRAINT fk_listing_id
  FOREIGN KEY ("listing_id")
  REFERENCES "Listings" ("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

ALTER TABLE "Reviews" 
  ADD CONSTRAINT fk_listing_id_reviews
  FOREIGN KEY ("listing_id")
  REFERENCES "Listings" ("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

-- Empêcher la suppression d'un utilisateur s'il a des réservations
ALTER TABLE "Bookings" 
  ADD CONSTRAINT fk_user_id_restrict
  FOREIGN KEY ("user_id")
  REFERENCES "Users" ("id")
  ON DELETE RESTRICT;

-- Assurer que l'utilisateur référencé existe avant de créer une réservation ou un commentaire
ALTER TABLE "Bookings" 
  ADD CONSTRAINT fk_user_id_bookings
  FOREIGN KEY ("user_id")
  REFERENCES "Users" ("id")
  ON DELETE NO ACTION
  ON UPDATE CASCADE;

ALTER TABLE "Reviews" 
  ADD CONSTRAINT fk_user_id_reviews
  FOREIGN KEY ("user_id")
  REFERENCES "Users" ("id")
  ON DELETE NO ACTION
  ON UPDATE CASCADE;

-- Assurer que les rôles référencés existent avant d'assigner un rôle à un utilisateur
ALTER TABLE "UserRole" 
  ADD CONSTRAINT fk_user_id_userrole
  FOREIGN KEY ("user_id")
  REFERENCES "Users" ("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

ALTER TABLE "UserRole" 
  ADD CONSTRAINT fk_role_id_userrole
  FOREIGN KEY ("role_id")
  REFERENCES "Roles" ("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

-- Assurer que les images référencées existent avant de les associer à une annonce
ALTER TABLE "ListingImages" 
  ADD CONSTRAINT fk_listing_id_images
  FOREIGN KEY ("listing_id")
  REFERENCES "Listings" ("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

-- Assurer que les biens existent avant de les associer à une annonce
-- Note: La table "Biens" n'existe pas dans le schéma actuel. Si "Biens" est remplacé par "Listings" ou une autre table, ajustez en conséquence.
-- ALTER TABLE "Listings" 
--   ADD CONSTRAINT fk_bien_existe 
--   FOREIGN KEY ("bien_id")
--   REFERENCES "Biens" ("id")
--   ON DELETE RESTRICT;

-- Validation supplémentaire : Assurer que la date de début de disponibilité est dans le futur (optionnel)
-- Vous pouvez décommenter et ajuster cette contrainte si nécessaire.
-- ALTER TABLE "Listings" 
--   ADD CONSTRAINT available_from_future 
--   CHECK (available_from >= CURRENT_DATE);