"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import styles from "./PublicListings.module.css";
import ListingService from "@/services/listing.service";
import Search from "@/components/Search/Search";
import Pagination from "@/components/Pagination/Pagination";

const ListingPage = () => {
    const router = useRouter();
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [searchParams, setSearchParams] = useState<{
        location: string;
        startDate: Date | null;
        endDate: Date | null;
    }>({
        location: '',
        startDate: null,
        endDate: null,
    });

    const listingsPerPage = 10;

    const { data, isLoading, isError, error } = useQuery(
        ['listings', currentPage, searchParams],
        async () => {
            const response = await ListingService.searchListings(
                searchParams.location,
                searchParams.startDate ? searchParams.startDate.toISOString() : '',
                searchParams.endDate ? searchParams.endDate.toISOString() : '',
                currentPage,
                listingsPerPage,
                'created_at',
                'desc'
            );
            return response;
        },
        {
            onSuccess: (response) => {
                const { data, pagination } = response;
                setTotalResults(pagination.total);
                setTotalPages(pagination.totalPages);
                setCurrentPage(pagination.page);
            },
        }
    );

    const handleRedirect = (id: number) => {
        router.push(`/listing/${id}`);
    };

    const handleSearchResults = (results: { data: any[]; pagination: any }, params: any) => {
        const { data, pagination } = results;

        if (data.length > 0) {
            setSearchParams(params);
            setTotalResults(pagination.total);
            setTotalPages(pagination.totalPages);
            setCurrentPage(pagination.page);
        } else {
            setTotalResults(0);
            setTotalPages(0);
            setCurrentPage(1);
        }
    };

    const handlePageChange = (newPage: number) => {
        setCurrentPage(newPage);
    };

    if (isLoading) {
        return <div className={styles.loading}>Chargement...</div>;
    }

    if (isError) {
        return <div className={styles.error}>Erreur : {error instanceof Error ? error.message : "Une erreur est survenue"}</div>;
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Annonces</h1>
            <Search onSearch={handleSearchResults} searchParams={searchParams} />
            <div className={styles.listings}>
                {Array.isArray(data?.data) && data?.data.length > 0 ? (
                    data?.data.map((listing) => (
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
