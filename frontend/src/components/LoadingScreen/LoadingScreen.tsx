import React from "react";
import styles from "./LoadingScreen.module.css";

const LoadingScreen = () => {
    return (
        <div className={styles.overlay}>
            <div className={styles.spinnerWrapper}>
                <div className={styles.spinner}></div>
                <p className={styles.loadingText}>Chargement...</p>
            </div>
        </div>
    );
};

export default LoadingScreen;