"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");

    toast.success("Déconnexion réussie !", {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });

    setTimeout(() => {
      window.location.href = "/";
    }, 2000);
  };

  return (
    <>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "10px 20px",
          backgroundColor: "#0070f3",
          color: "#fff",
        }}
      >
        <h1>ETNAir</h1>
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <li>
            <Link href="/">Accueil</Link>
          </li>
          <li>
            <Link href="/about">À propos</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
          <li>
            <Link href="/blog">Blog</Link>
          </li>
          <li>
            <Link href="/annonces">Annonces</Link>{" "}
            {/* Lien vers la page des annonces */}
          </li>
          <li>
            <Link href="/bien">Mettre mon logement en ligne</Link>{" "}
            {/* Lien vers la page des annonces */}
          </li>
          {isLoggedIn ? (
            <>
              <li>
                <Link href="/dashboard">Tableau de bord</Link>
              </li>
              <li>
                <Link href="/user-profile">Profil</Link>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  style={{
                    backgroundColor: "transparent",
                    border: "1px solid #fff",
                    borderRadius: "5px",
                    padding: "5px 10px",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  Déconnexion
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link href="/login">
                <button
                  style={{
                    backgroundColor: "#fff",
                    color: "#0070f3",
                    border: "none",
                    borderRadius: "5px",
                    padding: "5px 10px",
                    cursor: "pointer",
                  }}
                >
                  Connexion
                </button>
              </Link>
            </li>
          )}
        </ul>
      </nav>
      <ToastContainer />
    </>
  );
};

export default Navbar;
