"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Annonce from "../../models/annonce.interface";
import AnnonceImpl from "../../models/annonce.model";
import AnnonceService from "../../services/AnnonceService";
import CommentaireImpl from "../../models/commentaire.model";
import ImageBienImpl from "../../models/imageBien.model";
import ReservationImpl from "@/models/reservation.model";
import Slider from "react-slick";
import Image from 'next/image';
import BienImpl from "@/models/bien.model";

const AnnoncesPage = () => {
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>('');
  const [searching, setSearching] = useState<boolean>(false);

  useEffect(() => {
    const fetchAnnonces = async () => {
      setLoading(true);
      try {
        const response = await AnnonceService.getAnnonces();
        const annoncesData = response.map((item) => 
          new AnnonceImpl(
            item.id,
            item.titre,
            item.description,
            new BienImpl(
              item.Biens.id,
              item.Biens.utilisateur_id,
              item.Biens.nom,
              item.Biens.description,
              item.Biens.adresse,
              item.Biens.ville,
              item.Biens.pays,
              item.Biens.type_logement,
              item.Biens.surface,
              item.Biens.capacite,
              item.Biens.ImagesBiens.map((image: any) => new ImageBienImpl(image.url, image.description, image.ordre, image.date_ajout))
            ),
            item.Commentaires.map((comment: any) => new CommentaireImpl(comment.id, comment.contenu, comment.note, comment.utilisateur_id, comment.annonce_id, comment.date_creation, comment.user_creation)),
            item.Reservations.map((reservation: any) => new ReservationImpl(reservation.id, reservation.date_debut, reservation.date_fin, reservation.utilisateur_id, reservation.annonce_id, reservation.statut, reservation.date_reservation, reservation.date_creation, reservation.user_creation)),
          )
        );
        setAnnonces(annoncesData);
      } catch (error: any) {
        setError("Erreur lors du chargement des annonces.");
      } finally {
        setLoading(false);
      }
    };
    

    fetchAnnonces();
  }, []);

  const searchAnnonces = async () => {
    if (!query.trim()) return;
    setSearching(true);
    try {
      const response = await AnnonceService.searchAnnonces(query);
      const annoncesData = response.map((item) => 
        new AnnonceImpl(
          item.id,
          item.titre,
          item.description,
          new BienImpl(
            item.Biens.id,
            item.Biens.utilisateur_id,
            item.Biens.nom,
            item.Biens.description,
            item.Biens.adresse,
            item.Biens.ville,
            item.Biens.pays,
            item.Biens.type_logement,
            item.Biens.surface,
            item.Biens.capacite,
            item.Biens.ImagesBiens.map((image: any) => new ImageBienImpl(image.url, image.description, image.ordre, image.date_ajout))
          ),
          item.Commentaires.map((comment: any) => new CommentaireImpl(comment.id, comment.contenu, comment.note, comment.utilisateur_id, comment.annonce_id, comment.date_creation, comment.user_creation)),
          item.Reservations.map((reservation: any) => new ReservationImpl(reservation.id, reservation.date_debut, reservation.date_fin, reservation.utilisateur_id, reservation.annonce_id, reservation.statut, reservation.date_reservation, reservation.date_creation, reservation.user_creation)),
        )
      );
      setAnnonces(annoncesData);
    } catch (error: any) {
      setError("Erreur lors de la recherche des annonces.");
    } finally {
      setSearching(false);
    }
  };
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      searchAnnonces();
    }
  };

  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="container mx-auto p-6 bg-gray-800">
      <h1 className="text-3xl font-bold text-center mb-8">Liste des Annonces</h1>
  
      <div className="mb-4">
        <label htmlFor="search" className="text-lg font-semibold mr-2">
          Filtrer :
        </label>
        <input
          id="search"
          type="text"
          value={query}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown}
          className="border p-2 rounded bg-black text-white"
          placeholder="Rechercher par mot clé"
        />
        <button
          onClick={searchAnnonces}
          className="ml-2 p-2 bg-blue-500 text-white rounded"
        >
          Rechercher
        </button>
        {searching && <p>Recherche en cours...</p>}
      </div>
  
      <div>
        {annonces.length === 0 ? (
          <p>Aucune annonce disponible</p>
        ) : (
          annonces.map((annonce) => (
            <div
              key={annonce.id}
              className="mb-6 p-6 border-2 border-blue-500 rounded-lg shadow-md bg-grey-100"
            >
              <Link href={`/annonces/${annonce.id}`} className="block">
                <h2 className="text-2xl font-semibold hover:underline">{annonce.titre}</h2>
              </Link>
              <p className="text-blue-700 mt-2">{annonce.description}</p>
                <div className="mt-6">
                {annonce.Biens && (
                  <>
                    <p>{annonce.Biens.ville},<strong>  {annonce.Biens.pays}</strong></p>
                      <div className="mt-4">
                    </div>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
  
};

export default AnnoncesPage;
