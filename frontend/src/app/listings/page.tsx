"use client";

import React, { useReducer, useEffect } from "react";
import { useRouter } from "next/navigation"; // Remplace `next/router` par `next/navigation`
import styles from "./ListingPage.module.css";
import ListingService from "@/services/listing.service";
import { listingsReducer, initialState } from "@/reducer/listings.reducer";
import Search from "@/components/Search/Search";

const ListingPage = () => {
    const router = useRouter(); // Correct usage for Next.js app directory
    const [state, dispatch] = useReducer(listingsReducer, initialState);

    useEffect(() => {
        const fetchListings = async () => {
            dispatch({ type: "FETCH_START" });

            try {
                const listings = await ListingService.getListings();
                dispatch({ type: "FETCH_SUCCESS", payload: listings });
            } catch (error: any) {
                dispatch({ type: "FETCH_ERROR", payload: error.message });
            }
        };

        fetchListings();
    }, []);

    const { listings, isLoading, error } = state;

    if (isLoading) {
        return <div className={styles.loading}>Chargement...</div>;
    }

    if (error) {
        return <div className={styles.error}>Erreur : {error}</div>;
    }

    const handleRedirect = (id: number) => {
        router.push(`/listing/${id}`); // Utilisation correcte avec `next/navigation`
    };

    // Gestion des résultats de la recherche
    const handleSearchResults = (results: any[]) => {
        dispatch({ type: "FETCH_SUCCESS", payload: results });
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Annonces</h1>
            {/* Passage de la fonction onSearch */}
            <Search onSearch={handleSearchResults} />
            <div className={styles.listings}>
                {listings.map((listing) => (
                    <div
                        key={listing.id}
                        className={styles.listing}
                        onClick={() => handleRedirect(listing.id)} // Redirection au clic
                    >
                        <h2>{listing.title}</h2>
                        <p>{listing.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ListingPage;
