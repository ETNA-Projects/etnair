"use client";
import { useEffect, useState } from 'react';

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
}

interface Annonce {
  id: number;
  bien_id: number;
  titre: string;
  description: string;
  prix: string;
  date_disponible_start: string;
  date_disponible_end: string;
  statut: string;
  Biens: Bien;
}

const AnnoncesPage = () => {
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnnonces = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/annonces', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          }
        });

        if (!response.ok) {
          throw new Error('Erreur de récupération des annonces');
        }

        const data = await response.json();
        setAnnonces(data);
      } catch (err) {
        setError('Erreur lors du chargement des annonces.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnnonces();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
  };

  const formatPrix = (prix: string) => {
    const prixNumber = parseFloat(prix);
    return prixNumber.toFixed(2);
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="container mx-auto p-6 bg-grey"> 
      <h1 className="text-3xl font-bold text-center mb-8">Liste des Annonces</h1>

      <div>
        {annonces.length === 0 ? (
          <p>Aucune annonce disponible</p>
        ) : (
          annonces.map((annonce) => (
            <div
              key={annonce.id}
              className="mb-6 p-6 border-2 border-blue-500 rounded-lg shadow-md bg-grey-100" 
            >
              <h2 className="text-2xl font-semibold">{annonce.titre}</h2>
              <p className="text-blue-700 mt-2">{annonce.description}</p>
              <div className="mt-4">
                <p><strong>Bien :</strong> {annonce.Biens.nom}</p>
                <p><strong>Adresse :</strong> {annonce.Biens.adresse}, {annonce.Biens.ville}, {annonce.Biens.pays}</p>
                <p><strong>Type :</strong> {annonce.Biens.type_logement}</p>
                <p><strong>Surface :</strong> {annonce.Biens.surface} m²</p>
                <p><strong>Capacité :</strong> {annonce.Biens.capacite} personnes</p>
              </div>
              <div className="mt-4">
                <p><strong>Prix :</strong> {formatPrix(annonce.prix)} €</p>
                <p><strong>Date de début :</strong> {formatDate(annonce.date_disponible_start)}</p>
                <p><strong>Date de fin :</strong> {formatDate(annonce.date_disponible_end)}</p>
                <p><strong>Statut :</strong> {annonce.statut === "publi_e" ? "Publiée" : "Non publiée"}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AnnoncesPage;
