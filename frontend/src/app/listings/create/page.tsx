"use client";

import React, { useState } from "react";
import ListingService from "@/services/listing.service";
import styles from "./CreatingListing.module.css";

const CreateListing = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        address: "",
        city: "",
        country: "",
        propertyType: "", // Default
        area: "",
        capacity: "",
        price: "",
        availableFrom: "",
        availableUntil: "",
        status: ""
    });

    const handleNextStep = () => {
        setStep(step + 1);
    };

    const handlePreviousStep = () => {
        setStep(step - 1);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async () => {
        try {
            await ListingService.createListing({
                ...formData,
                area: parseFloat(formData.area),
                capacity: parseInt(formData.capacity, 10),
                price: parseFloat(formData.price),
                available_from: new Date(formData.availableFrom),
                available_until: new Date(formData.availableUntil),
            });
            alert("Annonce créée avec succès !");
        } catch (error: any) {
            console.error("Erreur lors de la création de l'annonce :", error.message);
            alert("Erreur lors de la création de l'annonce.");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.progressBar}>
                {["Général", "Localisation", "Détails", "Disponibilités", "Confirmation"].map((label, index) => (
                    <div key={index} className={`${styles.step} ${step > index ? styles.completed : ""}`}>
                        {label}
                    </div>
                ))}
            </div>

            {step === 1 && (
                <div className={styles.form}>
                    <h2>Informations générales</h2>
                    <label>
                        Titre
                        <input type="text" name="title" value={formData.title} onChange={handleChange} />
                    </label>
                    <label>
                        Description
                        <textarea name="description" value={formData.description} onChange={handleChange} />
                    </label>
                    <button onClick={handleNextStep}>Suivant</button>
                </div>
            )}

            {step === 2 && (
                <div className={styles.form}>
                    <h2>Localisation</h2>
                    <label>
                        Adresse
                        <input type="text" name="address" value={formData.address} onChange={handleChange} />
                    </label>
                    <label>
                        Ville
                        <input type="text" name="city" value={formData.city} onChange={handleChange} />
                    </label>
                    <label>
                        Pays
                        <input type="text" name="country" value={formData.country} onChange={handleChange} />
                    </label>
                    <button onClick={handlePreviousStep}>Précédent</button>
                    <button onClick={handleNextStep}>Suivant</button>
                </div>
            )}

            {step === 3 && (
                <div className={styles.form}>
                    <h2>Détails de la propriété</h2>
                    <label>
                        Type de propriété
                        <select name="propertyType" value={formData.propertyType} onChange={handleChange}>
                            {Object.values(PropertyType).map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Surface (m²)
                        <input type="number" name="area" value={formData.area} onChange={handleChange} />
                    </label>
                    <label>
                        Capacité (personnes)
                        <input type="number" name="capacity" value={formData.capacity} onChange={handleChange} />
                    </label>
                    <button onClick={handlePreviousStep}>Précédent</button>
                    <button onClick={handleNextStep}>Suivant</button>
                </div>
            )}

            {step === 4 && (
                <div className={styles.form}>
                    <h2>Disponibilités et prix</h2>
                    <label>
                        Prix (€)
                        <input type="number" name="price" value={formData.price} onChange={handleChange} />
                    </label>
                    <label>
                        Disponible à partir du
                        <input type="date" name="availableFrom" value={formData.availableFrom} onChange={handleChange} />
                    </label>
                    <label>
                        Disponible jusqu'au
                        <input type="date" name="availableUntil" value={formData.availableUntil} onChange={handleChange} />
                    </label>
                    <button onClick={handlePreviousStep}>Précédent</button>
                    <button onClick={handleNextStep}>Suivant</button>
                </div>
            )}

            {step === 5 && (
                <div className={styles.form}>
                    <h2>Confirmation</h2>
                    <p>Veuillez vérifier les informations avant de soumettre.</p>
                    <pre>{JSON.stringify(formData, null, 2)}</pre>
                    <button onClick={handlePreviousStep}>Précédent</button>
                    <button onClick={handleSubmit}>Créer l'annonce</button>
                </div>
            )}
        </div>
    );
};

export default CreateListing;