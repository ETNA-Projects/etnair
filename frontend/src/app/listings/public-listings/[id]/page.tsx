"use client";

import React, { useEffect, useState } from "react";
import { use } from "react";
import ListingService from "@/services/listing.service";
import { Listing } from "@/models/listing.model";
import styles from "./PublicListingsDetails.module.css";

const PublicListingsDetails = ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = use(params); // Déballage de params avec React.use()
    const [listing, setListing] = useState<Listing | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchListing = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const fetchedListing = await ListingService.getListingById(id);
                setListing(fetchedListing);
            } catch (err: any) {
                console.error("Erreur lors de la récupération de l'annonce :", err);
                setError("Impossible de récupérer les détails de cette annonce.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchListing();
    }, [id]);

    if (isLoading) {
        return <div className={styles.loading}>Chargement...</div>;
    }

    if (error) {
        return <div className={styles.error}>{error}</div>;
    }

    if (!listing) {
        return <div className={styles.error}>Aucune annonce trouvée.</div>;
    }

    return (
        <main className={styles.main}>
            {/* Image principale */}
            <section className={styles.hero}>
                <img
                    src="/images/example-property.jpg"
                    alt={listing.title}
                    className={styles.heroImage}
                />
                <div className={styles.heroOverlay}></div>
                <div className={styles.heroContent}>
                    <h1 className={styles.title}>{listing.title}</h1>
                    <p className={styles.subtitle}>{listing.description}</p>
                </div>
            </section>

            {/* Informations principales */}
            <section className={styles.details}>
                <div className={styles.info}>
                    <h2 className={styles.infoTitle}>Détails</h2>
                    <ul className={styles.infoList}>
                        <li>
                            <strong>Prix :</strong> {listing.formatPrice()}
                        </li>
                        <li>
                            <strong>Type :</strong> {listing.propertyType}
                        </li>
                        <li>
                            <strong>Surface :</strong> {listing.area} m²
                        </li>
                        <li>
                            <strong>Capacité :</strong> {listing.capacity} personnes
                        </li>
                        <li>
                            <strong>Adresse :</strong> {listing.address}, {listing.city},{" "}
                            {listing.country}
                        </li>
                    </ul>
                </div>

                {/* Informations supplémentaires */}
                <div className={styles.additionalInfo}>
                    <h2 className={styles.infoTitle}>Disponibilités</h2>
                    <p>
                        Ce logement est disponible du{" "} {/* Impossible, faire un calendrier avec toute les dates de dispo */}
                        {listing.availabilities[0].startDate.toLocaleDateString()} au{" "}
                        {listing.availabilities[0].endDate ? listing.availabilities[0].endDate!.toLocaleDateString()
                            : new Date().toLocaleDateString()}.
                    </p>
                </div>
            </section>

            {/* Avis */}
            <section className={styles.reviews}>
                <h2 className={styles.infoTitle}>Avis</h2>
                <p>Aucun avis n'a été publié pour ce logement.</p>
            </section>
        </main>
    );
};

export default PublicListingsDetails;