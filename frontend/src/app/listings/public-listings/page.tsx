"use client";

import React, { useReducer, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./PublicListings.module.css";
import ListingService from "@/services/listing.service";
import { listingsReducer, initialState } from "@/reducer/listings.reducer";
import Search from "@/components/Search/Search";
import Pagination from "@/components/Pagination/Pagination";

const ListingPage = () => {
    const router = useRouter();
    const [state, dispatch] = useReducer(listingsReducer, initialState);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalResults, setTotalResults] = useState(0);
    const [searchParams, setSearchParams] = useState<{
        location: string;
        startDate: Date | null;
        endDate: Date | null;
    }>({
        location: '',
        startDate: null,
        endDate: null
    });
    const listingsPerPage = 10;

    useEffect(() => {
        const fetchListings = async () => {
            dispatch({ type: 'FETCH_START' });

            try {
                const response = await ListingService.searchListings(
                    searchParams.location,
                    searchParams.startDate ? searchParams.startDate.toISOString() : '',
                    searchParams.endDate ? searchParams.endDate.toISOString() : '',
                    currentPage,
                    listingsPerPage,
                    'created_at',
                    'desc'
                );
                console.log("Response:", response);
                const { data, pagination } = response;                
                setTotalResults(pagination.total);
                setTotalPages(pagination.totalPages);
                setCurrentPage(pagination.page);

                dispatch({ type: 'FETCH_SUCCESS', payload: data, pagination: pagination });
            } catch (error: any) {
                dispatch({ type: 'FETCH_ERROR', payload: error.message });
            }
        };

        fetchListings();
    }, [currentPage, searchParams]);

    const { listings, isLoading, error } = state;

    const handleRedirect = (id: number) => {
        router.push(`/listing/${id}`);
    };

    const handleSearchResults = (results: { data: any[]; pagination: any }, params: any) => {
        console.log("Results:", results);

        const { data, pagination } = results;

        if (data.length > 0) {
            dispatch({
                type: "FETCH_SUCCESS",
                payload: data,
                pagination: pagination
            });

            setSearchParams(params);
            setTotalResults(pagination.total);
            setTotalPages(pagination.totalPages);
            setCurrentPage(1);
        } else {
            if (currentPage > 1) {
                dispatch({
                    type: "FETCH_SUCCESS",
                    payload: [],
                    pagination: { total: 0, totalPages: 0, page: currentPage }
                });
            } else {
                dispatch({
                    type: "FETCH_SUCCESS",
                    payload: [],
                    pagination: { total: 0, totalPages: 0, page: 1 }
                });
            }
            setTotalResults(0);
            setTotalPages(0);
        }
    };

    const handlePageChange = (newPage: number) => {
        if (totalResults === 0 && newPage !== 1) return;
        setCurrentPage(newPage);
    };

    useEffect(() => {
        if (totalPages > 0 || totalResults > 0) {
            console.log('Pagination updated:', { totalPages, totalResults });
        }
    }, [totalPages, totalResults]);

    if (isLoading) {
        return <div className={styles.loading}>Chargement...</div>;
    }

    if (error) {
        return <div className={styles.error}>Erreur : {error}</div>;
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Annonces</h1>
            <Search onSearch={handleSearchResults} searchParams={searchParams} />
            <div className={styles.listings}>
                {Array.isArray(listings) && listings.length > 0 ? (
                    listings.map((listing) => (
                        <div
                            key={listing.id}
                            className={styles.listing}
                            onClick={() => handleRedirect(listing.id)}
                        >
                            <h2>{listing.title}</h2>
                            <p>{listing.description}</p>
                        </div>
                    ))
                ) : (
                    <div>Aucune annonce trouvée.</div>
                )}
            </div>

            {totalResults > 0 && totalPages > 1 && (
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
