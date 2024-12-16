"use client";

import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import styles from "./AvailabilityManager.module.css";
import { IAvailability } from "@/interfaces/availability.interface";
import { FaTrashAlt } from "react-icons/fa"; // Icône de suppression

interface AvailabilityManagerProps {
    availabilities: IAvailability[];
    onChange: (availabilities: IAvailability[]) => void;
}

const AvailabilityManager: React.FC<AvailabilityManagerProps> = ({ availabilities, onChange }) => {
    const [errors, setErrors] = useState<{ [key: number]: string }>({});

    const handleAddAvailability = () => {
        const newAvailability = {
            id: null,
            startDate: new Date(),
            endDate: null,
        };
        const updatedAvailabilities = [...availabilities, newAvailability];
        onChange(updatedAvailabilities);
        validateAvailabilities(updatedAvailabilities);
    };

    const handleRemoveAvailability = (index: number) => {
        const updatedAvailabilities = availabilities.filter((_, i) => i !== index);
        onChange(updatedAvailabilities);
        validateAvailabilities(updatedAvailabilities);
    };

    const handleStartDateChange = (date: Date, index: number) => {
        const updatedAvailabilities = availabilities.map((availability, i) =>
            i === index ? { ...availability, startDate: date } : availability
        );
        validateAvailabilities(updatedAvailabilities);
        onChange(updatedAvailabilities);
    };

    const handleEndDateChange = (date: Date | null, index: number) => {
        const updatedAvailabilities = availabilities.map((availability, i) =>
            i === index ? { ...availability, endDate: date } : availability
        );
        validateAvailabilities(updatedAvailabilities);
        onChange(updatedAvailabilities);
        console.log(updatedAvailabilities);
    };

    const validateAvailabilities = (availabilities: IAvailability[]) => {
        const today = new Date();
        const newErrors: { [key: number]: string } = {};
        today.setHours(0, 0, 0, 0);

        availabilities.forEach((availability, index) => {
            if (!availability.startDate || !availability.endDate) {
                newErrors[index] = "Les deux dates doivent être sélectionnées.";
                return;
            }

            const startDate = new Date(availability.startDate);
            const endDate = new Date(availability.endDate);

            if (startDate >= endDate) {
                newErrors[index] = "La date de début doit être antérieure à la date de fin.";
                return;
            }

            if (startDate < today) {
                newErrors[index] = "La date de début doit être aujourd'hui ou plus tard.";
                return;
            }

            for (let i = 0; i < availabilities.length; i++) {
                if (i !== index) {
                    const other = availabilities[i];
                    const otherStartDate = new Date(other.startDate);
                    const otherEndDate = new Date(other.endDate as Date);

                    if (startDate <= otherEndDate && endDate > otherStartDate) {
                        newErrors[index] = "Les disponibilités ne doivent pas se chevaucher.";
                        break;
                    }
                }
            }
        });

        setErrors(newErrors);
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Gérer les disponibilités</h2>
            {availabilities.map((availability, index) => (
                <div key={index} className={styles.availabilityBox}>
                    <div className={styles.boxHeader}>
                        <h3 className={styles.boxTitle}>Disponibilité {index + 1}</h3>
                        <button
                            type="button"
                            onClick={() => handleRemoveAvailability(index)}
                            className={styles.iconButton}
                        >
                            <FaTrashAlt className={styles.icon} />
                        </button>
                    </div>
                    <div className={styles.datesGroup}>
                        <div className={styles.datePicker}>
                            <label>Date de début</label>
                            <DatePicker
                                selected={availability.startDate}
                                onChange={(date) => handleStartDateChange(date!, index)}
                                placeholderText="Date de début"
                                dateFormat="dd/MM/yyyy"
                                className={`${styles.dateInput} ${errors[index] ? styles.errorInput : ""}`}
                            />
                        </div>
                        <div className={styles.datePicker}>
                            <label>Date de fin</label>
                            <DatePicker
                                selected={availability.endDate}
                                onChange={(date) => handleEndDateChange(date!, index)}
                                placeholderText="Date de fin"
                                dateFormat="dd/MM/yyyy"
                                className={`${styles.dateInput} ${errors[index] ? styles.errorInput : ""}`}
                            />
                        </div>
                    </div>
                    {errors[index] && <p className={styles.errorText}>{errors[index]}</p>}
                </div>
            ))}
            <button type="button" onClick={handleAddAvailability} className={styles.addButton}>
                Ajouter une disponibilité
            </button>
        </div>
    );
};

export default AvailabilityManager;