"use client";

import Link from "next/link";
import { FiHome, FiInfo, FiPhone, FiUser, FiLogOut, FiEdit } from "react-icons/fi";
import { FaBlog, FaBullhorn } from "react-icons/fa";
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
import { BsHouseDoorFill } from "react-icons/bs";
import { MdOutlineCampaign, MdOutlineHomeWork } from "react-icons/md";
import { RiAdvertisementLine } from "react-icons/ri";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { isLoading, startLoading, stopLoading } = useLoading();
  const [isInitialized, setIsInitialized] = React.useState(false);

  const router = useRouter();
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);

  const userRole = useAppSelector((state) => state.user.userInfo);

  console.log(userRole);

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
    router.push(PAGE_URL.LOGIN);
  };

  // Afficher un écran de chargement tant que l'application n'est pas initialisée
  if (!isInitialized || isLoading) {
    return <LoadingScreen />;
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
                  <FaBullhorn className="w-4 h-4" /> Annonces
                </Link>
              </li>
              <li>
                <Link href={PAGE_URL.MY_LISTINGS} className={styles.navLink}>
                  <MdOutlineHomeWork className="w-5 h-5" /> Mes logements
                </Link>
              </li>
              <li>
                {userRole?.roles?.some(role => role.role.name === 'admin') && (
                  <Link href={PAGE_URL.DASHBOARD} className={styles.navLink}>
                    <FiUser className="w-4 h-4" />
                  </Link>
                )}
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