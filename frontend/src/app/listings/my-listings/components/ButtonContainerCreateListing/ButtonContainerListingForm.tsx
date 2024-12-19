"use client";

import React from "react";
import styles from "./ButtonContainerListingForm.module.css";

interface ButtonContainerListingFormProps {
    onPrevious: () => void;
    onNext: (data?: any) => void;
    isLastStep: boolean;
    isFirstStep: boolean;
    isUpdate?: boolean;
}

const ButtonContainerListingForm: React.FC<ButtonContainerListingFormProps> = ({
    onPrevious,
    onNext,
    isLastStep,
    isFirstStep,
    isUpdate,
}) => {
    return (
        <div className={styles.buttonContainer}>
            {!isFirstStep && (
                <button onClick={onPrevious} className={styles.buttonSecondary}>
                    Précédent
                </button>
            )}
            <button onClick={onNext} className={styles.button}>
                {isLastStep ? (isUpdate ? "Valider modifications" : "Créer l'annonce") : "Suivant"}
            </button>
        </div>
    );
};

export default ButtonContainerListingForm;