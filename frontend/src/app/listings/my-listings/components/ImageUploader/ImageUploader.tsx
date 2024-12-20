import React, { useState, useEffect } from "react";
import styles from "./ImageUploader.module.css";
import { FiUpload, FiX } from "react-icons/fi";

type ImageUploaderProps = {
    images: File[];
    onChange: (newImages: File[]) => void; // Callback pour remonter les images mises à jour
};

const ImageUploader: React.FC<ImageUploaderProps> = ({ images, onChange }) => {
    const [previewUrls, setPreviewUrls] = useState<string[]>([]);

    // Générer les URL de prévisualisation pour les images actuelles
    useEffect(() => {
        const urls = images.map((file) => URL.createObjectURL(file));
        setPreviewUrls(urls);

        // Nettoyer les URL pour éviter les fuites mémoire
        return () => urls.forEach((url) => URL.revokeObjectURL(url));
    }, [images]);

    // Ajouter des images
    const handleAddImages = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files) return;

        const newFiles = Array.from(files);
        const updatedImages = [...images, ...newFiles];
        onChange(updatedImages); // Mettre à jour les images avec la nouvelle sélection
    };

    // Supprimer une image par son index
    const handleRemoveImage = (index: number) => {
        const updatedImages = images.filter((_, i) => i !== index);
        onChange(updatedImages); // Mettre à jour la liste des images
    };

    return (
        <div className={styles.container}>
            {/* Section d'upload */}
            <div className={styles.uploadSection}>
                <label className={styles.uploadButton}>
                    <FiUpload size={20} className={styles.icon} />
                    <span>Ajouter des images</span>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleAddImages}
                        className={styles.fileInput}
                    />
                </label>
            </div>

            {/* Prévisualisation des images */}
            <div className={styles.previewGrid}>
                {previewUrls.map((url, index) => (
                    <div key={index} className={styles.previewItem}>
                        <img
                            src={url}
                            alt={`Image ${index + 1}`}
                            className={styles.imagePreview}
                        />
                        <button
                            type="button"
                            className={styles.removeButton}
                            onClick={() => handleRemoveImage(index)}
                        >
                            <FiX size={20} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageUploader;