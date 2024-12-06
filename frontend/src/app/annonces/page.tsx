"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Annonce from "../../models/annonce.interface";
import AnnonceImpl from "../../models/annonce.model";
import Bien from "../../models/bien.interface";
import AnnonceService from "../../services/AnnonceService";
import Slider from "react-slick";
import Image from 'next/image';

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
            item.bien_id,
            item.titre,
            item.description,
            item.prix,
            item.date_disponible_start,
            item.date_disponible_end,
            item.statut,
            item.date_creation,
            item.user_creation,
            item.date_modification,
            item.user_modification,
            item.Biens as Bien,
            item.Commentaires,
            item.Reservations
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
          item.bien_id,
          item.titre,
          item.description,
          item.prix,
          item.date_disponible_start,
          item.date_disponible_end,
          item.statut,
          item.date_creation,
          item.user_creation,
          item.date_modification,
          item.user_modification,
          item.Biens as Bien,
          item.Commentaires,
          item.Reservations
        )
      );
      setAnnonces(annoncesData);
    } catch (error: any) {
      setError("Erreur lors de la recherche des annonces.");
    } finally {
      setSearching(false);
    }
  };

  const formatDateRange = (dateStart: string, dateEnd: string) => {
    const startDate = new Date(dateStart);
    const endDate = new Date(dateEnd);
  
    const startDay = startDate.getDate();
    const startMonth = startDate.toLocaleString("fr-FR", { month: "long" });
    const startYear = startDate.getFullYear();
  
    const endDay = endDate.getDate();
    const endMonth = endDate.toLocaleString("fr-FR", { month: "long" });
    const endYear = endDate.getFullYear();
  
    if (startMonth === endMonth && startYear === endYear) {
      return `${startDay} - ${endDay} ${startMonth}`;
    }
  
    return `${startDay} ${startMonth} au ${endDay} ${endMonth}`;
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


  const formatPrix = (prix: number) => {
    return prix.toFixed(0);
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
                <div className="mt-4">
                {annonce.Biens?.ImagesBiens && annonce.Biens.ImagesBiens.length > 0 ? (
                  <Slider {...carouselSettings}>
                    {annonce.Biens.ImagesBiens.map((image, index) => (
                      <div key={index}>
                        <Image
                          src={image.url}
                          alt={image.description || "Image du bien"}
                          width={800}
                          height={600}
                          className="w-full h-96 object-cover rounded-lg"
                          onError={(e) => e.currentTarget.src = '/path/to/placeholder.jpg'} // Image de secours en cas d'erreur
                        />
                      </div>
                    ))}
                  </Slider>
                ) : (
                  <p>Aucune image disponible pour ce bien.</p>
                )}
              </div>
                <div className="mt-6">
                {annonce.Biens && (
                  <>
                    <p>{annonce.Biens.ville},<strong>  {annonce.Biens.pays}</strong></p>
                      <div className="mt-4">
                      <p>
                        <strong>{formatDateRange(annonce.date_disponible_start, annonce.date_disponible_end)}</strong>
                      </p>
                    </div>
                      <p>
                      <strong>{formatPrix(Number(annonce.prix))} €</strong> par nuit
                    </p>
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
