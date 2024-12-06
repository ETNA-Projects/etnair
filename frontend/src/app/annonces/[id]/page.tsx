"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";

interface Bien {
  id: number;
  utilisateur_id: number;
  nom: string;
  description: string;
  adresse: string;
  ville: string;
  pays: string;
  type_logement: string;
  surface: number;
  capacite: number;
  ImagesBiens: {
    id: number;
    bien_id: number;
    url: string;
    description: string;
    ordre: number;
    date_ajout: string;
  }[];
}

interface Commentaire {
  id: number;
  contenu: string;
  note: number;
  utilisateur_id: number;
  annonce_id: number;
  date_creation: string;
}

interface Annonce {
  id: number;
  titre: string;
  description: string;
  prix: string;
  date_disponible_start: string;
  date_disponible_end: string;
  statut: string;
  Biens: Bien;
  Commentaires: Commentaire[];
}

const AnnonceDetailsPage = () => {
  const { id } = useParams();
  const [annonce, setAnnonce] = useState<Annonce | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnonce = async () => {
      try {
        const token = localStorage.getItem("token");
        
        if (!token) {
          throw new Error("Token manquant, veuillez vous connecter.");
        }

        const response = await fetch(`http://localhost:3000/api/annonces/${id}`, {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });

        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        setAnnonce(data);
      } catch (error) {
        console.error("Erreur lors de la récupération de l'annonce : ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnonce();
  }, [id]);

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (!annonce) {
    return <div>Annonce introuvable</div>;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="container mx-auto p-6 bg-gray-800">
      <h1 className="text-3xl font-bold">{annonce.titre}</h1>
      <p>{annonce.description}</p>

      <div className="mt-6">
        <h3 className="text-2xl font-semibold">Détails du bien</h3>
        <p><strong>Nom du bien :</strong> {annonce.Biens.nom}</p>
        <p><strong>Description du bien :</strong> {annonce.Biens.description}</p>
        <p><strong>Adresse :</strong> {annonce.Biens.adresse}, {annonce.Biens.ville}, {annonce.Biens.pays}</p>
        <p><strong>Type de logement :</strong> {annonce.Biens.type_logement}</p>
        <p><strong>Surface :</strong> {annonce.Biens.surface} m²</p>
        <p><strong>Capacité :</strong> {annonce.Biens.capacite} personnes</p>
      </div>

      <div className="mt-6">
        <h3 className="text-2xl font-semibold">Images du bien</h3>
        {annonce.Biens.ImagesBiens && annonce.Biens.ImagesBiens.length > 0 ? (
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

        {annonce.Commentaires.length > 0 ? (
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
    </div>
  );
};

export default AnnonceDetailsPage;
