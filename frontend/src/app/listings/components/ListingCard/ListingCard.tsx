import React, { useState } from "react";
import styles from "./ListingCard.module.css";
import { Listing } from "@/models/listing.model";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa"; // Import des icônes

interface ListingCardProps {
    listing: Listing;
    onItemClick: (id: number) => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, onItemClick }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handleNextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (listing.images && currentImageIndex < listing.images.length - 1) {
            setCurrentImageIndex((prevIndex) => prevIndex + 1);
        }
    };

    const handlePrevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (listing.images && currentImageIndex > 0) {
            setCurrentImageIndex((prevIndex) => prevIndex - 1);
        }
    };

    return (
        <div className={styles.card} onClick={() => onItemClick(listing.id!)}>
            <div className={styles.carousel}>
                {listing.images && listing.images.length > 0 ? (
                    <>
                        <img
                            src={listing.images[currentImageIndex].url}
                            alt={`Image ${currentImageIndex + 1}`}
                            className={styles.carouselImage}
                        />
                        {listing.images.length > 1 && (
                            <>
                                <button className={styles.prevButton} onClick={handlePrevImage}>
                                    <FaArrowLeft />
                                </button>
                                <button className={styles.nextButton} onClick={handleNextImage}>
                                    <FaArrowRight />
                                </button>
                            </>
                        )}
                    </>
                ) : (
                    <div className={styles.placeholder}>Aucune image</div>
                )}
            </div>
            <div className={styles.details}>
                <h2 className={styles.title}>{listing.city}, {listing.country}</h2>
                <p className={styles.price}>
                    <span className={styles.priceValue}>{listing.formatPrice()}</span>
                    <span className={styles.priceText}>par nuit</span>
                </p>
                <p className={styles.meta}>
                    {listing.city}, {listing.country}
                </p>
            </div>
        </div>
    );
};

export default ListingCard;