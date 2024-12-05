"use client"
import { useEffect, useState } from 'react';

interface Annonce {
  id: number;
  bien_id: number;
  titre: string;
  description: string;
  prix: number;
  date_disponible_start: string;
  date_disponible_end: string;
  statut: string;
}

const AnnoncesPage = () => {
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>('');
  const [searching, setSearching] = useState<boolean>(false);

  useEffect(() => {
    const fetchAnnonces = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/annonces', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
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

    if (query === '') {
      fetchAnnonces();
    } else {
      searchAnnonces(query);
    }
  }, [query]);

  const searchAnnonces = async (searchQuery: string) => {
    setSearching(true);
    try {
      const response = await fetch(`http://localhost:3000/api/annonces/search?query=${searchQuery}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Erreur de recherche des annonces');
      }

      const data = await response.json();
      setAnnonces(data);
    } catch (err) {
      setError('Erreur lors de la recherche des annonces.');
    } finally {
      setSearching(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value); 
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

      <div className="mb-4">
        <label htmlFor="search" className="text-lg font-semibold mr-2">Rechercher :</label>
        <input
          id="search"
          type="text"
          value={query}
          onChange={handleSearchChange}
          className="border p-2 rounded bg-black text-white"
          placeholder="Rechercher par titre"
        />
        {searching && <p>Recherche en cours...</p>}
      </div>

      <div>
        {annonces.length === 0 ? (
          <p>Aucune annonce disponible</p>
        ) : (
          annonces.map((annonce) => (
            <div
              key={annonce.id}
              className="mb-6 p-6 border-2 border-blue-500 rounded-lg shadow-md bg-grey-light"
            >
              <h2 className="text-2xl font-semibold">{annonce.titre}</h2>
              <p className="text-blue-700 mt-2">{annonce.description}</p>
              <div className="mt-4">
                <p><strong>Prix :</strong> {annonce.prix} €</p>
                <p><strong>Date de début :</strong> {new Date(annonce.date_disponible_start).toLocaleDateString()}</p>
                <p><strong>Date de fin :</strong> {new Date(annonce.date_disponible_end).toLocaleDateString()}</p>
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
