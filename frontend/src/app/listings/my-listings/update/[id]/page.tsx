"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ListingForm from "@/app/listings/my-listings/components/ListingForm/ListingForm";
import { Listing } from "@/models/listing.model";
import ListingService from "@/services/listing.service";

const UpdateListingPage = () => {
    const { id } = useParams();
    const [initialData, setInitialData] = useState<Listing | null>(null);

    useEffect(() => {
        const fetchListing = async () => {
            try {
                const data = await ListingService.getListingById(id as string);
                setInitialData(Listing.fromJson(data));
            } catch (error) {
                console.error("Erreur lors de la récupération de l'annonce :", error);
            }
        };

        if (id) fetchListing();
    }, [id]);

    const handleUpdateListing = async (updatedListing: Listing) => {
        try {
            await ListingService.updateListing(id as string, updatedListing);
            alert("Annonce mise à jour avec succès !");
        } catch (error) {
            console.error("Erreur lors de la mise à jour de l'annonce :", error);
            alert("Erreur lors de la mise à jour de l'annonce.");
        }
    };

    if (!initialData) return <p>Chargement des données...</p>;

    return (
        <div>
            <h1>Modifier une annonce</h1>
            <ListingForm initialData={initialData} onSubmit={handleUpdateListing} isUpdate />
        </div>
    );
};

export default UpdateListingPage;