"use client";

import { useEffect, useState } from "react";
import userService from "@/services/user.service";

export default function ProfilePage() {
  const [user, setUser] = useState<{
    profile_picture: string | null;
    name: string;
    email: string;
  }>({
    profile_picture: null,
    name: "",
    email: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalField, setModalField] = useState<"name" | "email" | null>(null);
  const [newFieldValue, setNewFieldValue] = useState("");

  // Charger les données utilisateur à l'initialisation
  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setError("Token d'accès non trouvé.");
      return;
    }

    userService
      .getCurrentUser(accessToken)
      .then((data) => {
        setUser({
          profile_picture: data.profile_picture,
          email: data.email,
          name: data.name,
        });
      })
      .catch((err) => {
        console.error("Erreur lors de la récupération des données :", err);
        setError("Impossible de récupérer les informations utilisateur.");
      });
  }, []);

  // Gérer le changement de fichier pour l'image de profil
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]);

      // Afficher un aperçu de l'image avant de la télécharger
      const reader = new FileReader();
      reader.onload = () => {
        const imageUrl = reader.result as string;
        setUser((prevUser) => ({
          ...prevUser,
          profile_picture: imageUrl, // Mettre à jour l'aperçu de l'image
        }));
      };
      reader.readAsDataURL(event.target.files[0]);
    }
  };

  // Télécharger l'image vers le serveur
  const handleUpload = () => {
    if (!file) {
      alert("Veuillez sélectionner un fichier.");
      return;
    }

    const token = localStorage.getItem("accessToken");
    if (!token) {
      alert("Token non trouvé. Veuillez vous reconnecter.");
      return;
    }

    setUploading(true);

    userService
      .updateProfilePicture(file, token)
      .then((data) => {
        setUser((prevUser) => ({
          ...prevUser,
          profile_picture: data.data, // Mettre à jour l'image de profil après le téléchargement
        }));
        setUploading(false);
        setFile(null); // Clear the file input
      })
      .catch((err) => {
        console.error("Erreur lors de l'upload de l'image :", err);
        setError("Impossible d'uploader la photo.");
        setUploading(false);
      });
  };

  const handleOpenModal = (field: "name" | "email") => {
    setModalField(field);
    setNewFieldValue(user[field]);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalField(null);
    setNewFieldValue("");
  };

  const handleUpdateField = () => {
    if (!modalField) return;

    const token = localStorage.getItem("accessToken");
    if (!token) {
      alert("Token non trouvé. Veuillez vous reconnecter.");
      return;
    }

    userService
      .updateUserField(modalField, newFieldValue, token)
      .then((data) => {
        setUser((prevUser) => ({
          ...prevUser,
          [modalField]: data[modalField],
        }));
        handleCloseModal();
      })
      .catch((err) => {
        console.error("Erreur lors de la mise à jour :", err);
        setError("Impossible de mettre à jour les informations.");
      });
  };

  return (
    <main className="flex flex-col items-center justify-start min-h-screen bg-gray-100 p-4">
      {/* Affichage de l'image de profil */}
      <div className="relative">
        <img
          src={user.profile_picture || ""}
          alt=""
          width={128}
          height={128}
          className="my-10 rounded-full object-cover cursor-pointer border-4 border-gray-300 shadow"
          onClick={() => document.getElementById("file-input")?.click()} // Ouvre le sélecteur de fichiers lorsqu'on clique sur l'image
        />
        <input
          id="file-input"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Afficher le bouton de changement d'image seulement si un fichier est sélectionné */}
      {file && (
        <button
          onClick={handleUpload}
          disabled={uploading}
          className="mt-4 my-5 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {uploading ? "Envoi en cours..." : "Changer l'image"}
        </button>
      )}

      {/* Affichage des erreurs */}
      {error && (
        <div className="my-6 mt-4 text-red-600 text-sm font-semibold">
          {error}
        </div>
      )}

      {/* Affichage des informations utilisateur */}
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
        <div className="mb-4 flex justify-between items-center">
          <strong className="text-gray-700">Nom :</strong>
          <span className="font-bold text-gray-900">{user.name}</span>
          <button
            onClick={() => handleOpenModal("name")}
            className="ml-4 bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
          >
            Modifier
          </button>
        </div>
        <div className="mb-4 flex justify-between items-center">
          <strong className="text-gray-700">Email :</strong>
          <span className="font-bold text-gray-900">{user.email}</span>
          <button
            onClick={() => handleOpenModal("email")}
            className="ml-4 bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
          >
            Modifier
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Modifier {modalField}
            </h2>
            <input
              type="text"
              value={newFieldValue}
              onChange={(e) => setNewFieldValue(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded mb-4 text-gray-900"
            />
            <button
              onClick={handleUpdateField}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mr-2"
            >
              Modifier
            </button>
            <button
              onClick={handleCloseModal}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Annuler
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
