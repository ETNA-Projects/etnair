import React from 'react';
import styles from './ListingsGrid.module.css';

interface ListingsGridProps {
  listings: any[];
  onItemClick: (id: number) => void;
}

const ListingsGrid: React.FC<ListingsGridProps> = ({ listings, onItemClick }) => {
  return (
    <div className={styles.listings}>
      {listings.map((listing) => (
        <div
          key={listing.id}
          className={styles.listing}
          onClick={() => onItemClick(listing.id)}
        >
          <h2>{listing.title}</h2>
          <p>{listing.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ListingsGrid;
