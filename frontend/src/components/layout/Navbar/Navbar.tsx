"use client";

import Link from "next/link";
import { FiHome, FiInfo, FiPhone, FiUser, FiLogOut, FiEdit, FiList } from "react-icons/fi";
import { FaBlog, FaBullhorn } from "react-icons/fa";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PAGE_URL } from "@/constants/routes";
import styles from "@/components/layout/Navbar/NavbarPage.module.css";
import { useRouter } from "next/navigation";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { logout } from "@/redux/slices/userSlice";
import React, { useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen/LoadingScreen";
import { useLoading } from "@/hooks/useLoading";
import { showSuccessToast } from "@/components/Toast/toast.utils";
import { MdOutlineHomeWork } from "react-icons/md";

const Navbar = () => {
  const { isLoading, startLoading, stopLoading } = useLoading();
  const [isInitialized, setIsInitialized] = React.useState(false);
  const [isExpanded, setIsExpanded] = React.useState(false);

  const router = useRouter();
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);

  const userRole = useAppSelector((state) => state.user.userInfo);

  // Gérer l'initialisation avec useLoading
  useEffect(() => {
    if (typeof isLoggedIn !== "undefined") {
      stopLoading();
      setIsInitialized(true);
    } else {
      startLoading();
    }
  }, [isLoggedIn, startLoading, stopLoading]);

  const handleLogout = () => {
    dispatch(logout());
    showSuccessToast("Vous êtes déconnecté avec succès.");
    router.push(PAGE_URL.LOGIN);
  };

  const toggleNavbar = () => {
    setIsExpanded(!isExpanded);
  };

  // Afficher un écran de chargement tant que l'application n'est pas initialisée
  if (!isInitialized || isLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
      {/* Top Navbar */}
      <nav className={styles.topNavbar}>
        <div className={styles.brandLink} onClick={toggleNavbar}>
          ETNAir
        </div>
        <div className={styles.topNavButtons}>
          {isLoggedIn ? (
            <>
              {userRole?.roles?.some(role => role.role.name === 'admin') && (
                <Link href={PAGE_URL.DASHBOARD} className={styles.navLink}>
                  <FiUser className="w-4 h-4" /> Admin
                </Link>
              )}
              <button onClick={handleLogout} className={styles.logoutButton}>
                <FiLogOut className="w-4 h-4" /> Déconnexion
              </button>
            </>
          ) : (
            <Link href={PAGE_URL.LOGIN}>
              <button className={styles.loginButton}>
                <FiUser className="w-4 h-4" /> Connexion
              </button>
            </Link>
          )}
        </div>
      </nav>

      {/* Side Navbar */}
      <nav className={`${styles.sideNavbar} ${isExpanded ? styles.expanded : ''}`}>
        <ul className={styles.navLinks}>
          <li>
            <Link href={PAGE_URL.HOME} className={styles.navLink}>
              <FiHome className="w-4 h-4" />
              <span className={styles.linkText}>Accueil</span>
            </Link>
          </li>
          {isLoggedIn && (
            <>
              <li>
                <Link href={PAGE_URL.ALL_LISTINGS} className={styles.navLink}>
                  <FaBullhorn className="w-4 h-4" /> 
                  <span className={styles.linkText}>Annonces</span>
                </Link>
              </li>
              <li>
                <Link href={PAGE_URL.MY_LISTINGS} className={styles.navLink}>
                  <MdOutlineHomeWork className="w-5 h-5" />
                  <span className={styles.linkText}>Mes logements</span>
                </Link>
              </li>
            </>
          )}
          <li>
            <Link href={PAGE_URL.ABOUT} className={styles.navLink}>
              <FiInfo className="w-4 h-4" />
              <span className={styles.linkText}>À propos</span>
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.CONTACT} className={styles.navLink}>
              <FiPhone className="w-4 h-4" />
              <span className={styles.linkText}>Contact</span>
            </Link>
          </li>
          <li>
            <Link href={PAGE_URL.BLOG} className={styles.navLink}>
              <FaBlog className="w-4 h-4" />
              <span className={styles.linkText}>Blog</span>
            </Link>
          </li>
        </ul>

        
      </nav>
      <ToastContainer />
    </>
  );
};

export default Navbar;