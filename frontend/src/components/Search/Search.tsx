'use client';
import { useState } from 'react';
import styles from './Search.module.css';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import ListingService from '@/services/listing.service';

interface SearchProps {
    onSearch: (results: any[]) => void;
}

const Search = ({ onSearch }: SearchProps) => {
    const [location, setLocation] = useState('');
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const handleSearch = async () => {
        try {
            const results = await ListingService.searchListings(
                location,
                startDate?.toISOString() || null,
                endDate?.toISOString() || null
            );
            onSearch(results); // Envoie les résultats au parent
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
