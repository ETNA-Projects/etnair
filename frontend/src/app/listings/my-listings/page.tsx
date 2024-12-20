"use client";

import React from "react";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import ListingsGrid from "../components/ListingsGrid/ListingsGrid";
import styles from "./MyListingsPage.module.css";
import ListingService from "@/services/listing.service";
import { useRouter } from "next/navigation";
import { Listing } from "@/models/listing.model";
import { PAGE_URL } from "@/constants/routes";
import { FaPlusCircle } from "react-icons/fa";
import { withAuth } from "@/hoc/withAuth";

const MyListingsPage: React.FC = () => {
	const router = useRouter();

	// Utilisation de React Query pour récupérer les annonces
	const { data: listings, isLoading, isError, error }: UseQueryResult<Listing[], Error> = useQuery({
		queryKey: ["myListings"],
		queryFn: async () => {
			return await ListingService.getMyListings();
		},
	});

	// Gestion des clics sur un élément de la grille
	const handleItemClick = (id: number) => {
		router.push(PAGE_URL.LISTING_DETAILS(id.toString()));
	};

	if (isLoading) {
		return <div className={styles.loading}>Chargement de vos annonces...</div>;
	}

	if (isError) {
		return (
			<div className={styles.error}>
				Erreur lors du chargement de vos annonces :{" "}
				{error instanceof Error ? error.message : "Erreur inconnue"}
			</div>
		);
	}

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Mes Annonces</h1>
			{listings && listings.length > 0 ? (
				<ListingsGrid listings={listings} onItemClick={handleItemClick} />
			) : (
				<div className={styles.noListings}>Vous n'avez aucune annonce.</div>
			)}
			<div className={styles.createButtonContainer}>
				<button
					className={styles.createButton}
					onClick={() => router.push(PAGE_URL.MY_LISTING_CREATE)}
				>
					<FaPlusCircle className={styles.createButtonIcon} size={18} />
					Créer une nouvelle annonce
				</button>
			</div>
		</div>
	);
};

export default withAuth(MyListingsPage);