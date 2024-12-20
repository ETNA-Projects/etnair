import React from "react";
import styles from "./ConfirmationStepListingForm.module.css";
import { Utils } from "@/utils/utils";
import { Listing } from "@/models/listing.model";

interface ConfirmationStepListingFormProps {
    data: Record<string, any>;
}

const formatValue = (value: any, label: string) => {
    if (Array.isArray(value)) {
        // Gère les tableaux, par exemple availabilities
        return value.length > 0
            ? value.map((item, index) => {
                if (label === "Disponibilités" && typeof item === "object") {
                    return (
                        <div key={index} className={styles.availabilityItem}>
                            <p>
                                Début : {Utils.formatDate(item.startDate)}
                            </p>
                            <p>
                                Fin : {Utils.formatDate(item.endDate)}
                            </p>
                        </div>
                    );
                }
                return (
                    <div key={index}>
                        {typeof item === "object"
                            ? Object.entries(item).map(([subKey, subValue]) => (
                                <p key={subKey}>
                                    <span className={styles.availabilityLabel}>
                                        {Utils.capitalize(subKey)} :
                                    </span>{" "}
                                    {formatSimpleValue(subValue)}
                                </p>
                            ))
                            : <p>{item}</p>}
                    </div>
                );
            })
            : "Aucune donnée disponible";
    }

    if (typeof value === "object" && value !== null) {
        // Gère un objet
        return Object.entries(value).map(([subKey, subValue]) => (
            <p key={subKey}>
                <span className={styles.infoLabel}>
                    {Utils.capitalize(subKey)} :
                </span>{" "}
                {formatSimpleValue(subValue)}
            </p>
        ));
    }

    if (value === null || value === undefined || value === "") {
        return "Non spécifié";
    }

    if (typeof value === "number" && label === "Prix") {
        return `${value.toLocaleString("fr-FR")} €`;
    }

    return formatSimpleValue(value);
};

const formatSimpleValue = (value: any) => {
    if (value instanceof Date) {
        return Utils.formatDate(value.toString());
    }

    if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z$/.test(value)) {
        return Utils.formatDate(value);
    }

    if (typeof value === "object" && value !== null) {
        return JSON.stringify(value);
    }

    if (value === null || value === undefined || value === "") {
        return "Non spécifié";
    }

    return value.toString();
};

const ConfirmationStepListingForm: React.FC<ConfirmationStepListingFormProps> = ({ data }) => {

    return (
        <div className={styles.confirmationContainer}>
            <h2 className={styles.title}>Confirmation</h2>
            <p className={styles.description}>
                Veuillez vérifier les informations ci-dessous avant de soumettre votre formulaire.
            </p>
            <div className={styles.infoGrid}>
                {Object.entries(Listing.DISPLAY_PROPERTIES_FR).map(([key, label]) => {
                    if (data[key] !== undefined) {
                        return (
                            <div key={key} className={styles.infoItem}>
                                <span className={styles.infoLabel}>{label} :</span>
                                <span className={styles.infoValue}>
                                    {formatValue(data[key], key)}
                                </span>
                            </div>
                        );
                    }
                    return null;
                })}
            </div>
        </div>
    );
};

export default ConfirmationStepListingForm;