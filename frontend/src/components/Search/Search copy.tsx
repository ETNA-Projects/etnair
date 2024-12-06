'use client';

import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css'; // Import global des styles DatePicker
import './Search.module.css'; // Import des styles personnalisés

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
        <div
            style={{
                margin: '1.5em auto 2em auto',
                padding: '20px',
                borderRadius: '15px',
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
                backgroundColor: 'white',
            }}
        >
            <h2
                style={{
                    textAlign: 'center',
                    marginBottom: '20px',
                    color: '#000000',
                    fontSize: '24px',
                }}
            >
                Trouvez votre destination
            </h2>
            <div
                style={{
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap',
                    color: '#000000',
                }}
            >
                <input
                    type="text"
                    placeholder="Lieu"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    style={{
                        flex: '1',
                        padding: '10px',
                        border: '1px solid #ccc',
                        borderRadius: '10px',
                        fontSize: '16px',
                        height: '46px',
                    }}
                />

                <DatePicker
                    selected={startDate}
                    onChange={(date: Date | null) => setStartDate(date)}
                    placeholderText="Date d'arrivée"
                    dateFormat="dd/MM/yyyy"
                    className="flex-1 p-2 border border-gray-300 rounded-md text-base h-12 text-black"
                    popperPlacement="bottom-start"
                    portalId="datepicker-portal"
                />

                <DatePicker
                    selected={endDate}
                    onChange={(date: Date | null) => setEndDate(date)}
                    placeholderText="Date de départ"
                    dateFormat="dd/MM/yyyy"
                    className="flex-1 p-2 border border-gray-300 rounded-md text-base h-12 text-black"
                    popperPlacement="bottom-start"
                    portalId="datepicker-portal"
                />

                <button
                    onClick={handleSearch}
                    className="flex-1 p-2 bg-blue-500 text-white rounded-md font-bold text-base hover:bg-blue-600 transition h-12"
                >
                    Rechercher
                </button>
            </div>
        </div>
    );
};

export default Search;
