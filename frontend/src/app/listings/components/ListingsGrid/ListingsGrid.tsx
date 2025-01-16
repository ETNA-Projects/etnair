import React from 'react';
import styles from './ListingsGrid.module.css';
import ListingCard from '../ListingCard/ListingCard';
import { Listing } from '@/models/listing.model';

interface ListingsGridProps {
    listings: Listing[];
    onItemClick: (id: number) => void;
}

const ListingsGrid: React.FC<ListingsGridProps> = ({ listings, onItemClick }) => {
    return (
        <div className={styles.listings}>
            {listings.map((listing) => (
                <ListingCard
                    key={listing.id}
                    listing={listing}
                    onItemClick={onItemClick}
                />
            ))}
        </div>
    );
};

export default ListingsGrid;