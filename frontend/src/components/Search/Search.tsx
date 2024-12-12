'use client';

import { useState, useEffect } from 'react';
import styles from './Search.module.css';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import ListingService from '@/services/listing.service';

interface SearchProps {
    onSearch: (results: { data: any[], pagination: any }, params: any) => void;
    searchParams: { location: string; startDate: Date | null; endDate: Date | null }; // Ajout des paramètres de recherche
}

const Search = ({ onSearch, searchParams }: SearchProps) => {
    const [location, setLocation] = useState(searchParams.location);
    const [startDate, setStartDate] = useState(searchParams.startDate);
    const [endDate, setEndDate] = useState(searchParams.endDate);

    useEffect(() => {
        setLocation(searchParams.location);
        setStartDate(searchParams.startDate);
        setEndDate(searchParams.endDate);
    }, [searchParams]);

    const handleSearch = async () => {
        if (!location && !startDate && !endDate) {
            return;
        }

        if (startDate && endDate && startDate > endDate) {
            console.error("La date de départ doit être après la date d'arrivée.");
            return;
        }

        try {
            const results = await ListingService.searchListings(
                location || '',
                startDate ? startDate.toISOString() : '',
                endDate ? endDate.toISOString() : ''
            );
            onSearch(results, { location, startDate, endDate });
        } catch (error) {
            console.error('Erreur lors de la recherche :', error);
        }
    };

    return (
        <div className={styles['search-container']}>
            <h2 className={styles['search-title']}>Trouvez votre destination</h2>
            <div className={styles['search-fields']}>
                <input
                    type="text"
                    placeholder="Lieu"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={styles['input-field']}
                />
                <DatePicker
                    selected={startDate}
                    onChange={(date: Date | null) => setStartDate(date)}
                    placeholderText="Date d'arrivée"
                    dateFormat="dd/MM/yyyy"
                    className={styles['datepicker-custom']}
                />
                <DatePicker
                    selected={endDate}
                    onChange={(date: Date | null) => setEndDate(date)}
                    placeholderText="Date de départ"
                    dateFormat="dd/MM/yyyy"
                    className={styles['datepicker-custom']}
                />
                <button
                    onClick={handleSearch}
                    className={styles['search-button']}
                >
                    Rechercher
                </button>
            </div>
        </div>
    );
};

export default Search;
