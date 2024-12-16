"use client";

import React from "react";
import ListingForm from "../components/ListingForm/ListingForm";
import { IListing } from "@/interfaces/listing.interface";
import ListingService from "@/services/listing.service";
import { ListingCreationRequestDto } from "@/types/listingCreationRequest.dto";

const CreateListingPage = () => {
	// Données initiales pour une nouvelle annonce
	const initialData: IListing = {
		title: "",
		description: "",
		price: 0,
		status: "draft",
		address: "",
		city: "",
		country: "",
		propertyType: "apartment",
		area: 0,
		capacity: 0,
		availabilities: [],
		images: [],
	};

	const handleCreateListing = async (listing: ListingCreationRequestDto) => {
		try {
			await ListingService.createListing(listing);
			alert("Annonce créée avec succès !"); // Remplacer par un toast
		} catch (error) {
			console.error("Erreur lors de la création de l'annonce :", error);
			alert("Erreur lors de la création de l'annonce.");
		}
	};

	return (
		<div>
			<h1>Créer une annonce</h1>
			<ListingForm
				initialData={initialData}
				onSubmit={handleCreateListing}
				isUpdate={false}
			/>
		</div>
	);
};

export default CreateListingPage;