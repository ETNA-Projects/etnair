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

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <h1>Liste des Annonces</h1>
      <div>
        {annonces.length === 0 ? (
          <p>Aucune annonce disponible</p>
        ) : (
          annonces.map((annonce) => (
            <div key={annonce.id} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc' }}>
              <h2>{annonce.titre}</h2>
              <p>{annonce.description}</p>
              <p><strong>Prix:</strong> {annonce.prix} €</p>
              <p><strong>Date de début:</strong> {new Date(annonce.date_disponible_start).toLocaleDateString()}</p>
              <p><strong>Date de fin:</strong> {new Date(annonce.date_disponible_end).toLocaleDateString()}</p>
              <p><strong>Statut:</strong> {annonce.statut}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AnnoncesPage;
