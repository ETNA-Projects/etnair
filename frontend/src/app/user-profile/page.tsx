"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState({
    email: "",
    nom: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`http://localhost:3000/api/users/currentUser`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Erreur lors de la récupération des données.");
        }
        return res.json();
      })
      .then((data) => {
        setUser({ email: data.email, nom: data.nom });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur lors de la récupération des données :", err);
        setError("Impossible de récupérer les informations utilisateur.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-lg font-bold text-gray-700">Chargement...</div>
      </div>
    );
  }

  if (error) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <div className="text-red-600 text-lg font-semibold">{error}</div>
      </main>
    );
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Profil utilisateur
      </h1>

      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
        <div className="mb-4 flex justify-between">
          <strong className="text-gray-700">Nom :</strong>
          <span className="font-bold text-gray-900">{user.nom}</span>
        </div>
        <div className="mb-4 flex justify-between">
          <strong className="text-gray-700">Email :</strong>
          <span className="font-bold text-gray-900">{user.email}</span>
        </div>
        <div className="mb-4 flex justify-between">
          <strong className="text-gray-700">Mot de passe :</strong>
          <span className="font-bold text-gray-500">••••••••</span>
        </div>
      </div>
    </main>
  );
}
