"use client";
import React from "react";
import styles from "./ProgressBarCreateListing.module.css";

interface ProgressBarCreateListingProps {
    steps: string[];
    currentStep: number;
}

const ProgressBarCreateListing: React.FC<ProgressBarCreateListingProps> = ({
    steps,
    currentStep,
}) => {
    return (
        <div className={styles.progressBar}>
            {steps.map((label, index) => (
                <div key={index} className={styles.stepContainer}>
                    <div
                        className={`${styles.stepCircle} ${currentStep > index + 1
                            ? styles.completed
                            : currentStep === index + 1
                                ? styles.active
                                : ""
                            }`}
                    >
                        {index + 1}
                    </div>
                    <div className={styles.stepLabel}>{label}</div>
                </div>
            ))}
        </div>
    );
};

export default ProgressBarCreateListing;