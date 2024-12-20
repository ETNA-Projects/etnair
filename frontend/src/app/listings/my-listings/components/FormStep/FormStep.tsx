"use client";

import React from "react";
import styles from "./FormStep.module.css";

interface FormStepProps {
    title: string;
    children: React.ReactNode;
}

const FormStep: React.FC<FormStepProps> = ({ title, children }) => {
    return (
        <div className={styles.form}>
            <h2>{title}</h2>
            {children}
        </div>
    );
};

export default FormStep;