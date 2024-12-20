"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./Home.module.css";
import { PAGE_URL } from "@/constants/routes";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Bienvenue sur ETNAir</h1>
          <p className={styles.subtitle}>
            Découvrez des logements uniques et vivez une expérience inoubliable.
          </p>
          <Link href={PAGE_URL.ALL_LISTINGS}>
            <button className={styles.heroButton}>Découvrez nos annonces</button>
          </Link>
        </div>
        <div className={styles.heroImage}>
          <Image
            src="/images/beach2.jpg"
            alt="Image Rocheuse"
            layout="fill"
            objectFit="cover"
            className={styles.image}
            priority
          />
        </div>
      </section>

      {/* Destination Gallery */}
      <section className={styles.gallery}>
        <h2 className={styles.galleryTitle}>Destinations populaires</h2>
        <div className={styles.galleryGrid}>
          <div className={styles.galleryItem}>
            <Image
              src="/images/mountain.jpg"
              alt="Montagne"
              width={400}
              height={300}
              className={styles.galleryImage}
            />
            <h3 className={styles.galleryText}>Aventures en montagne</h3>
          </div>
          <div className={styles.galleryItem}>
            <Image
              src="/images/bateaux.jpg"
              alt="Port de Bateaux"
              width={400}
              height={300}
              className={styles.galleryImage}
            />
            <h3 className={styles.galleryText}>Relaxez-vous au bord de l'eau</h3>
          </div>
          <div className={styles.galleryItem}>
            <Image
              src="/images/map.jpg"
              alt="Carte"
              width={400}
              height={300}
              className={styles.galleryImage}
            />
            <h3 className={styles.galleryText}>Explorez des itinéraires uniques</h3>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.cta}>
        <div className={styles.ctaOverlay}></div>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaText}>Prêt pour votre prochaine aventure ?</h2>
          <Link href={PAGE_URL.ALL_LISTINGS}>
            <button className={styles.ctaButton}>Explorez maintenant</button>
          </Link>
        </div>
      </section>
    </main>
  );
}