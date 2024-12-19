"use client";

import Link from "next/link";
import { FiHome, FiInfo, FiPhone, FiUser, FiLogOut, FiEdit } from "react-icons/fi";
import { FaBlog } from "react-icons/fa";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PAGE_URL } from "@/constants/routes";
import styles from "./NavbarPage.module.css";
import { useRouter } from "next/navigation";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { logout } from "@/redux/slices/userSlice";
import React, { useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen/LoadingScreen";
import { useLoading } from "@/hooks/useLoading";

const Navbar = () => {
  const { isLoading, stopLoading, startLoading } = useLoading(); // Gestion dynamique du chargement
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const router = useRouter();
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);

  // Surveiller l'état d'hydratation et isLoggedIn pour arrêter dynamiquement le chargement
  useEffect(() => {
    if (typeof isLoggedIn !== "undefined") {
      stopLoading(); // Une fois que Redux a déterminé si l'utilisateur est connecté ou non
    } else {
      startLoading(); // En cas de transition ou chargement initial
    }
  }, [isLoggedIn, stopLoading, startLoading]);

  const handleLogout = () => {
    dispatch(logout());
    router.push(PAGE_URL.LOGIN);
  };

  if (isLoading) {
    return <LoadingScreen />; // Affiche l'écran de chargement tant que l'état n'est pas résolu
  }

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.brand}>
          <Link href={PAGE_URL.HOME} className={styles.brandLink}>
            ETNAir
          </Link>
        </div>
        <button
          className={styles.hamburger}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className={styles.hamburgerBar}></span>
          <span className={styles.hamburgerBar}></span>
          <span className={styles.hamburgerBar}></span>
        </button>
        <ul className={`${styles.navLinks} ${isMenuOpen ? styles.active : ""}`}>
          <li>
            <Link href={PAGE_URL.HOME} className={styles.navLink}>
              <FiHome className="w-4 h-4" /> Accueil
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.ABOUT} className={styles.navLink}>
              <FiInfo className="w-4 h-4" /> À propos
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.CONTACT} className={styles.navLink}>
              <FiPhone className="w-4 h-4" /> Contact
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.BLOG} className={styles.navLink}>
              <FaBlog className="w-4 h-4" /> Blog
            </Link>
          </li>
          {isLoggedIn ? (
            <>
              <li>
                <Link href={PAGE_URL.ALL_LISTINGS} className={styles.navLink}>
                  <FiHome className="w-5 h-5" /> Annonces
                </Link>
              </li>
              <li>
                <Link href={PAGE_URL.MY_LISTING_CREATE} className={styles.navLink}>
                  <FiEdit className="w-5 h-5" /> Mettre mon logement en ligne
                </Link>
              </li>
              <li>
                <Link href={PAGE_URL.DASHBOARD} className={styles.navLink}>
                  <FiUser className="w-4 h-4" />
                </Link>
              </li>
              <li>
                <button onClick={handleLogout} className={styles.logoutButton}>
                  <FiLogOut className="w-4 h-4" /> Déconnexion
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link href={PAGE_URL.LOGIN}>
                <button className={styles.loginButton}>
                  <FiUser className="w-4 h-4" /> Connexion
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