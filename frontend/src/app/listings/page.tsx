"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useListings } from '@/hooks/useListings';
import styles from './PublicListings.module.css';
import Search from '@/components/Search/Search';
import Pagination from '@/components/Pagination/Pagination';
import ListingsGrid from '@/components/ListingGrid/ListingGrid';

const ListingPage = () => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchParams, setSearchParams] = useState({
    location: '',
    startDate: null,
    endDate: null,
  });
  const { data, isLoading, isError, error } = useListings(searchParams, currentPage);

  const handleRedirect = (id: number) => {
    router.push(`/listing/${id}`);
  };

  const handleSearchResults = (params: any) => {
    setSearchParams(params);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage); 
  };

  if (isLoading) {
    return <div className={styles.loading}>Chargement...</div>;
  }

  if (isError) {
    return <div className={styles.error}>Erreur : {error instanceof Error ? error.message : 'Une erreur est survenue'}</div>;
  }

  const { listings, pagination } = data || {};
  const { totalPages, page, total, limit } = pagination || {};

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Annonces</h1>
      <Search onSearch={handleSearchResults} searchParams={searchParams} />
      
      <ListingsGrid listings={listings} onItemClick={handleRedirect} />

      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default ListingPage;
