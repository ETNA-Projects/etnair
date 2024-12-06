'use client';

import React, { useState } from "react";

const CreateBienForm = () => {
    const [formData, setFormData] = useState({
        nom: "",
        description: "",
        adresse: "",
        ville: "",
        pays: "",
        type_logement: "",
        surface: "",
        capacite: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form Data Submitted:", formData);

        try {
            const response = await fetch("/api/biens", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                alert("Bien créé avec succès !");
                setFormData({
                    nom: "",
                    description: "",
                    adresse: "",
                    ville: "",
                    pays: "",
                    type_logement: "",
                    surface: "",
                    capacite: "",
                });
            } else {
                const errorData = await response.json();
                alert(`Erreur : ${errorData.message}`);
            }
        } catch (error) {
            alert("Une erreur est survenue.");
            console.error(error);
        }
    };

    return (
        <div
            style={{
                maxWidth: "600px",
                margin: "40px auto",
                padding: "20px",
                backgroundColor: "#f9f9f9",
                borderRadius: "8px",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            }}
        >
            <h1
                style={{
                    textAlign: "center",
                    color: "#333",
                    marginBottom: "20px",
                }}
            >
                Créer un Bien
            </h1>
            <form onSubmit={handleSubmit}>
                {[
                    { label: "Nom", name: "nom", type: "text" },
                    { label: "Description", name: "description", type: "text" },
                    { label: "Adresse", name: "adresse", type: "text" },
                    { label: "Ville", name: "ville", type: "text" },
                    { label: "Pays", name: "pays", type: "text" },
                    { label: "Surface (m²)", name: "surface", type: "number" },
                    { label: "Capacité", name: "capacite", type: "number" },
                ].map((field, idx) => (
                    <div
                        key={idx}
                        style={{
                            marginBottom: "15px",
                        }}
                    >
                        <label
                            htmlFor={field.name}
                            style={{
                                display: "block",
                                fontWeight: "bold",
                                marginBottom: "5px",
                                color: "#555",
                            }}
                        >
                            {field.label} :
                        </label>
                        <input
                            type={field.type}
                            id={field.name}
                            name={field.name}
                            value={(formData as any)[field.name]}
                            onChange={handleChange}
                            required
                            style={{
                                width: "100%",
                                padding: "10px",
                                border: "1px solid #ddd",
                                borderRadius: "4px",
                                fontSize: "16px",
                            }}
                        />
                    </div>
                ))}

                <div
                    style={{
                        marginBottom: "15px",
                    }}
                >
                    <label
                        htmlFor="type_logement"
                        style={{
                            display: "block",
                            fontWeight: "bold",
                            marginBottom: "5px",
                            color: "#555",
                        }}
                    >
                        Type de logement :
                    </label>
                    <select
                        id="type_logement"
                        name="type_logement"
                        value={formData.type_logement}
                        onChange={handleChange}
                        required
                        style={{
                            width: "100%",
                            padding: "10px",
                            border: "1px solid #ddd",
                            borderRadius: "4px",
                            fontSize: "16px",
                            backgroundColor: "white",
                        }}
                    >
                        <option value="">Choisir...</option>
                        <option value="appartement">Appartement</option>
                        <option value="maison">Maison</option>
                        <option value="studio">Studio</option>
                        <option value="villa">Villa</option>
                    </select>
                </div>

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "12px",
                        backgroundColor: "#0070f3",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        transition: "background-color 0.3s",
                    }}
                    onMouseOver={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = "#005bb5";
                    }}
                    onMouseOut={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = "#0070f3";
                    }}
                >
                    Créer
                </button>
            </form>
        </div>
    );
};

export default CreateBienForm;