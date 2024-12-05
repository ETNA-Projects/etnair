"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    try {
      console.log("Tentative de connexion avec :", { username: email, password });

      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: email, password }),
      });

      console.log("Statut de la réponse :", response.status);
      const responseText = await response.text();

      console.log("Réponse brute : ", responseText);

      if (!response.ok) {
        try {
          const errorData = JSON.parse(responseText);
          setErrorMessage(errorData.message || "Une erreur est survenue.");
        } catch (parseError) {
          setErrorMessage("Une erreur est survenue.");
        }
        return;
      }
      

      let data;
      try {
        data = JSON.parse(responseText); 
      } catch (jsonError) {
        console.error("Erreur lors du parsing JSON :", jsonError);
        setErrorMessage("Erreur lors du traitement de la réponse du serveur.");
        return;
      }

      console.log("Token reçu :", data.access_token);

      if (!data.access_token) {
        setErrorMessage("Token non reçu !");
        return;
      }

      localStorage.setItem("token", data.access_token);

      alert("Connexion réussie !");
      window.location.href = "/";
    } catch (error: any) {
      console.error("Erreur de connexion :", error);
      setErrorMessage("Une erreur est survenue. Veuillez réessayer.");
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Connexion</h1>
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm"
      >
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="mt-2 w-full p-2 border rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Entrez votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-gray-700">
            Mot de passe
          </label>
          <input
            type="password"
            id="password"
            className="mt-2 w-full p-2 border rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Entrez votre mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {errorMessage && (
          <div className="mb-4 text-red-500 text-sm">{errorMessage}</div>
        )}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition duration-200"
        >
          Se connecter
        </button>
      </form>
      <p className="mt-4 text-center">
        Pas encore de compte ?{" "}
        <a href="/register" className="text-blue-600 hover:underline">
          S'inscrire ici
        </a>
      </p>
    </main>
  );
}
