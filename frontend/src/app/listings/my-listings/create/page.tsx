"use client";

import React from "react";
import ListingForm from "../components/ListingForm/ListingForm";
import { IListing } from "@/interfaces/listing.interface";
import ListingService from "@/services/listing.service";
import { ListingCreationRequestDto } from "@/types/listingCreationRequest.dto";
import styles from "./CreatingListing.module.css";
import { useRouter } from "next/navigation";
import { PAGE_URL } from "@/constants/routes";

const CreateListingPage = () => {
	const router = useRouter();

	// Données initiales pour une nouvelle annonce
	const initialData: IListing = {
		title: "",
		description: "",
		price: 0,
		status: "draft",
		address: "",
		city: "",
		country: "",
		propertytype: "apartment",
		area: 0,
		capacity: 0,
		availabilities: [],
	};

	const handleCreateListing = async (listing: ListingCreationRequestDto) => {
		try {
			await ListingService.createListing(listing);
			alert("Annonce créée avec succès !"); // Remplacer par un toast
			router.push(PAGE_URL.MY_LISTINGS);
		} catch (error) {
			console.error("Erreur lors de la création de l'annonce :", error);
			alert("Erreur lors de la création de l'annonce.");
		}
	};

	return (
		<div>
			<div className={styles.container}>
				<h1 className="text-2xl px-4 py-4 font-bold">Créer une annonce</h1>
			</div>
			<ListingForm
				initialData={initialData}
				onSubmit={handleCreateListing}
				isUpdate={false} />

		</div>
	);
};

export default CreateListingPage;