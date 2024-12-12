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
        // Vérifiez si tous les champs sont vides
        if (!location && !startDate && !endDate) {
            return;
        }
    
        // Vérifiez la cohérence des dates si elles sont définies
        if (startDate && endDate && startDate > endDate) {
            console.error("La date de départ doit être après la date d'arrivée.");
            return;
        }
    
        try {
            // Appelez le service avec des valeurs conditionnelles
            const results = await ListingService.searchListings(
                location || '', // Lieu vide si non défini
                startDate ? startDate.toISOString() : '', // Date de début vide si non définie
                endDate ? endDate.toISOString() : '' // Date de fin vide si non définie
            );
            onSearch(results);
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
