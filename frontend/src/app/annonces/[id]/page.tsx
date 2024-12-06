"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import AnnonceService from "../../../services/AnnonceService";
import AnnonceImpl from "../../../models/annonce.model";
import Bien from "../../../models/bien.interface";

const AnnonceDetailsPage = () => {
  const { id } = useParams();
  const [annonce, setAnnonce] = useState<AnnonceImpl | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnnonce = async () => {
      try {
        const token = localStorage.getItem("token");
        
        if (!token) {
          throw new Error("Token manquant, veuillez vous connecter.");
        }

        const response = await AnnonceService.getAnnonceById(id, token);
        
        if (response) {
          const annonceData = new AnnonceImpl(
            response.id,
            response.bien_id,
            response.titre,
            response.description,
            response.prix,
            response.date_disponible_start,
            response.date_disponible_end,
            response.statut,
            response.date_creation,
            response.user_creation,
            response.date_modification,
            response.user_modification,
            response.Biens as Bien,
            response.Commentaires,
            response.Reservations
          );
          setAnnonce(annonceData);
        } else {
          setError("Annonce non trouvée.");
        }
      } catch (error: any) {
        setError("Erreur lors de la récupération de l'annonce.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnonce();
  }, [id]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!annonce) {
    return <div>Annonce introuvable</div>;
  }

  return (
    <div className="container mx-auto p-6 bg-gray-800">
      <h1 className="text-3xl font-bold">{annonce.titre}</h1>
      <p>{annonce.description}</p>

      <div className="mt-6">
        <h3 className="text-2xl font-semibold">Détails du bien</h3>
        {annonce.Biens && (
          <>
            <p><strong>Nom du bien :</strong> {annonce.Biens.nom}</p>
            <p><strong>Description du bien :</strong> {annonce.Biens.description}</p>
            <p><strong>Adresse :</strong> {annonce.Biens.adresse}, {annonce.Biens.ville}, {annonce.Biens.pays}</p>
            <p><strong>Type de logement :</strong> {annonce.Biens.type_logement}</p>
            <p><strong>Surface :</strong> {annonce.Biens.surface} m²</p>
            <p><strong>Capacité :</strong> {annonce.Biens.capacite} personnes</p>
          </>
        )}
      </div>

      <div className="mt-6">
        <h3 className="text-2xl font-semibold">Images du bien</h3>
        {annonce.Biens && annonce.Biens.ImagesBiens && annonce.Biens.ImagesBiens.length > 0 ? (
          <div className="grid grid-cols-3 gap-4">
            {annonce.Biens.ImagesBiens.map((image) => (
              <div key={image.id}>
                <Image src={image.url} alt={image.description} layout="responsive" width={500} height={300} className="w-full h-auto" />
                <p>{image.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>Aucune image disponible pour ce bien.</p>
        )}
      </div>

      <div className="mt-6">
        <h3 className="text-2xl font-semibold">Disponibilité</h3>
        <p><strong>Prix :</strong> {parseFloat(annonce.prix).toFixed(2)} €</p>
        <p><strong>Date de début :</strong> {formatDate(annonce.date_disponible_start)}</p>
        <p><strong>Date de fin :</strong> {formatDate(annonce.date_disponible_end)}</p>
        <p><strong>Statut :</strong> {annonce.statut === "publi_e" ? "Publiée" : "Non publiée"}</p>
      </div>

      <div className="mt-6">
        <h3 className="text-2xl font-semibold">Commentaires</h3>
        {annonce.Commentaires && annonce.Commentaires.length > 0 ? (
          annonce.Commentaires.map((commentaire) => (
            <div key={commentaire.id} className="mb-4 p-4 border-b">
              <p><strong>Note :</strong> {commentaire.note} / 5</p>
              <p><strong>Commentaire :</strong> {commentaire.contenu}</p>
              <p><strong>Date :</strong> {formatDate(commentaire.date_creation)}</p>
            </div>
          ))
        ) : (
          <p>Aucun commentaire pour cette annonce.</p>
        )}
      </div>
            <div className="mt-6">
        <h3 className="text-2xl font-semibold">Réservations</h3>
        {annonce.Reservations && annonce.Reservations.length > 0 ? (
          annonce.Reservations.map((reservation) => (
            <div key={reservation.id} className="mb-4 p-4 border-b">
              <p><strong>Statut :</strong> {reservation.statut === "confirm_e" ? "Confirmée" : "Non confirmée"}</p>
              <p><strong>Date de début :</strong> {formatDate(reservation.date_debut)}</p>
              <p><strong>Date de fin :</strong> {formatDate(reservation.date_fin)}</p>
              <p><strong>Date de réservation :</strong> {formatDate(reservation.date_reservation)}</p>
            </div>
          ))
        ) : (
          <p>Aucune réservation pour cette annonce.</p>
        )}
      </div>
    </div>
  );
};

export default AnnonceDetailsPage;
