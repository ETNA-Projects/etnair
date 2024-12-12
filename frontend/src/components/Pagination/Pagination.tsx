import React from 'react';
import styles from './Pagination.module.css';


interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
  }) => {
    const handlePrev = () => {
      if (currentPage > 1) {
        onPageChange(currentPage - 1);
      }
    };
  
    const handleNext = () => {
      if (currentPage < totalPages) {
        onPageChange(currentPage + 1);
      }
    };
  
    return (
      <div className={styles.pagination}>
        <button 
          onClick={handlePrev} 
          disabled={currentPage === 1} 
          className="prev-button">
          Précédent
        </button>
        <span className="page-number">{currentPage} / {totalPages}</span>
        <button 
          onClick={handleNext} 
          disabled={currentPage === totalPages} 
          className="next-button">
          Suivant
        </button>
      </div>
    );
  };

  export default Pagination;
  