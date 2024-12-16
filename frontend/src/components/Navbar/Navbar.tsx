"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PAGE_URL } from "@/constants/routes";
import styles from "./NavbarPage.module.css";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
      <nav className={styles.navbar}>
        <div className={styles.brand}>
          <Link href={PAGE_URL.HOME} className={styles.brandLink}>
            ETNAir
          </Link>
        </div>
        {/* Hamburger menu for mobile */}
        <button
          className={styles.hamburger}
          onClick={() => setIsMenuOpen((prev) => !prev)} // Toggle the menu
        >
          <span className={styles.hamburgerBar}></span>
          <span className={styles.hamburgerBar}></span>
          <span className={styles.hamburgerBar}></span>
        </button>
        <ul
          className={`${styles.navLinks} ${isMenuOpen ? styles.active : ""
            }`} // Add class 'active' when isMenuOpen is true
        >
          <li>
            <Link href={PAGE_URL.HOME} className={styles.navLink}>
              Accueil
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.ABOUT} className={styles.navLink}>
              À propos
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.CONTACT} className={styles.navLink}>
              Contact
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.BLOG} className={styles.navLink}>
              Blog
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.ALL_LISTINGS} className={styles.navLink}>
              Annonces
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.MY_LISTING_CREATE} className={styles.navLink}>
              Mettre mon logement en ligne
            </Link>
          </li>
          {isLoggedIn ? (
            <>
              <li>
                <Link href={PAGE_URL.DASHBOARD} className={styles.navLink}>
                  Tableau de bord
                </Link>
              </li>
              <li>
                <button onClick={handleLogout} className={styles.logoutButton}>
                  Déconnexion
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link href={PAGE_URL.LOGIN}>
                <button className={styles.loginButton}>Connexion</button>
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