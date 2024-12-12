'use client';

import { useState } from 'react';
import styles from './Search.module.css';
import DatePicker from 'react-datepicker';

const Search = () => {
    const [location, setLocation] = useState('');
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const handleSearch = () => {
        console.log('Lieu :', location);
        console.log('Date d\'arrivée :', startDate?.toLocaleDateString());
        console.log('Date de départ :', endDate?.toLocaleDateString());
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
                    popperPlacement="bottom-start"
                    portalId="datepicker-portal"
                />

                <DatePicker
                    selected={endDate}
                    onChange={(date: Date | null) => setEndDate(date)}
                    placeholderText="Date de départ"
                    dateFormat="dd/MM/yyyy"
                    className={styles['datepicker-custom']}
                    popperPlacement="bottom-start"
                    portalId="datepicker-portal"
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
