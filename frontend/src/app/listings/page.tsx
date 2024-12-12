"use client";

import React, { useReducer, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./ListingPage.module.css";
import ListingService from "@/services/listing.service";
import { listingsReducer, initialState } from "@/reducer/listings.reducer";
import Search from "@/components/Search/Search";
import Pagination from "@/components/Pagination/Pagination";

const ListingPage = () => {
    const router = useRouter();
    const [state, dispatch] = useReducer(listingsReducer, initialState);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const listingsPerPage = 10;

    useEffect(() => {
        const fetchListings = async () => {
          dispatch({ type: 'FETCH_START' });
      
          try {
            const response = await ListingService.searchListings(
              '', // location
              '', // startDate
              '', // endDate
              currentPage, // page
              listingsPerPage, // limit
              'created_at', // orderBy
              'desc' // order
            );
            console.log("Response:", response);
            const { data, pagination } = response; 
            setTotalResults(pagination.total);
            setTotalPages(pagination.totalPages);
            setCurrentPage(pagination.page);
      
            dispatch({ type: 'FETCH_SUCCESS', payload: data }); 
          } catch (error: any) {
            dispatch({ type: 'FETCH_ERROR', payload: error.message });
          }
        };
      
        fetchListings();
      }, [currentPage]);

    const { listings, isLoading, error } = state;

    if (isLoading) {
        return <div className={styles.loading}>Chargement...</div>;
    }

    if (error) {
        return <div className={styles.error}>Erreur : {error}</div>;
    }

    const handleRedirect = (id: number) => {
        router.push(`/listing/${id}`);
    };

    const handleSearchResults = (results: any[]) => {
        dispatch({ type: "FETCH_SUCCESS", payload: results });
    };

    const handlePageChange = (newPage: number) => {
        setCurrentPage(newPage);
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Annonces</h1>
            <Search onSearch={handleSearchResults} />
            <div className={styles.listings}>
                {listings.map((listing) => (
                    <div
                        key={listing.id}
                        className={styles.listing}
                        onClick={() => handleRedirect(listing.id)}
                    >
                        <h2>{listing.title}</h2>
                        <p>{listing.description}</p>
                    </div>
                ))}
            </div>

            {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            )}
        </div>
    );
};

export default ListingPage;
