'use client';

import React, { useState } from 'react';
import { useListings } from '@/hooks/useListings';
import ListingsGrid from '../components/ListingsGrid/ListingsGrid';
import Pagination from '@/components/Pagination/Pagination';
import Search from '@/components/Search/Search';
import styles from './PublicListings.module.css';
import { useRouter } from 'next/navigation';
import { PAGE_URL } from '@/constants/routes';

const ListingPage = () => {
  const router = useRouter();

  const [searchParams, setSearchParams] = useState({
    location: '',
    startDate: null,
    endDate: null,
  });
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, error } = useListings(
    searchParams,
    currentPage
  );

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleSearch = (results, params) => {
    setSearchParams(params);
    setCurrentPage(1);
  };

  const handleItemClick = (id: number) => {
    router.push(PAGE_URL.LISTING_DETAILS(id.toString()));
  };

  const hasListings = data?.data && data.data.length > 0;

  if (isLoading) return <div className={styles.loading}>Chargement...</div>;
  if (isError)
    return <div className={styles.error}>Erreur : {error.message}</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Annonces</h1>
      <Search onSearch={handleSearch} searchParams={searchParams} />
      {hasListings ? (
        <ListingsGrid listings={data?.data} onItemClick={handleItemClick} />
      ) : (
        <div className={styles.noData}>Aucune annonce trouvée</div>
      )}
      {hasListings && (
        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={data?.pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
};

export default ListingPage;
