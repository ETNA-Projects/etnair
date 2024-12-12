import React from 'react';
import styles from './Pagination.module.css';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (newPage: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
    const handlePageClick = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    };

    const renderPageNumbers = () => {
        const pageNumbers = [];
        for (let i = 1; i <= totalPages; i++) {
            pageNumbers.push(
                <button
                    key={i}
                    onClick={() => handlePageClick(i)}
                    className={currentPage === i ? styles.active : ''}
                >
                    {i}
                </button>
            );
        }
        return pageNumbers;
    };

    return (
        <div className={styles.pagination}>
            {currentPage > 1 && (
                <button onClick={() => handlePageClick(currentPage - 1)} className={styles.prevNext}>
                    Précédent
                </button>
            )}
            {renderPageNumbers()}
            {currentPage < totalPages && (
                <button onClick={() => handlePageClick(currentPage + 1)} className={styles.prevNext}>
                    Suivant
                </button>
            )}
        </div>
    );
};

export default Pagination;
