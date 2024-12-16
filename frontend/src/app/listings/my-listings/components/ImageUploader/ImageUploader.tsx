import React, { useState } from "react";
import { IListingImage } from "@/interfaces/listingImage.interface";
import styles from "./ImageUploader.module.css"; // Import des styles modules
import { FiUpload, FiX } from "react-icons/fi"; // Icônes

type ImageUploaderProps = {
    images: IListingImage[];
    onChange: (newImages: IListingImage[]) => void;
};

const ImageUploader: React.FC<ImageUploaderProps> = ({ images, onChange }) => {
    const [previewUrls, setPreviewUrls] = useState<string[]>(
        images.map((image) => image.url)
    );

    const handleAddImages = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files) return;

        const newImages: IListingImage[] = Array.from(files).map((file, index) => ({
            id: Date.now() + index,
            url: URL.createObjectURL(file),
            description: "",
            order: images.length + index,
            createdBy: 0,
            updatedBy: 0,
        }));

        const updatedImages = [...images, ...newImages];
        setPreviewUrls(updatedImages.map((img) => img.url));
        onChange(updatedImages);
    };

    const handleRemoveImage = (index: number) => {
        const updatedImages = images.filter((_, i) => i !== index);
        const updatedPreviews = previewUrls.filter((_, i) => i !== index);

        setPreviewUrls(updatedPreviews);
        onChange(updatedImages);
    };

    return (
        <div className={styles.container}>
            <label className={styles.uploadButton}>
                <FiUpload size={16} className={styles.icon} />
                Ajouter
                <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleAddImages}
                    className={styles.fileInput}
                />
            </label>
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
                            <FiX size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageUploader;