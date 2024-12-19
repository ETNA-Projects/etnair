// src/app/listings/public-listings/components/Calendar/AvailabilityCalendar.tsx
'use client';

import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import styles from './AvailabilityCalendar.module.css';
import { IAvailability } from '../../../../../interfaces/availability.interface';

interface AvailabilityCalendarProps {
  availabilities: IAvailability[];
  onChange: (dates: [Date | null, Date | null]) => void;
}

const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  availabilities,
  onChange,
}) => {
  const [selection, setSelection] = useState<{
    start: Date | null;
    end: Date | null;
  }>({
    start: null,
    end: null,
  });

  // Fonction pour comparer deux dates sans le temps
  const isSameDay = (date1: Date, date2: Date): boolean => {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };

  // Convertir les disponibilités en dates
  const availableDates = availabilities.flatMap((availability) => {
    const start = new Date(availability.startDate);
    const end = availability.endDate ? new Date(availability.endDate) : start; // Utiliser start si endDate est null
    const dates = [];
    const current = new Date(start);
    while (isSameDay(current, end) || current < end) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return dates;
  });

  const tileDisabled = ({ date, view }: { date: Date; view: string }) => {
    if (view !== 'month') return false;
    return !availableDates.some((availableDate) =>
      isSameDay(availableDate, date)
    );
  };

  const onCalendarChange = (value: Date | Date[] | null) => {
    if (Array.isArray(value)) {
      setSelection({ start: value[0], end: value[1] });
      onChange([value[0], value[1]]); // Assurez-vous que le parent reçoive la mise à jour
    } else if (value instanceof Date) {
      setSelection({ start: value, end: null });
      onChange([value, null]); // Mise à jour au parent si une seule date est sélectionnée
    } else {
      setSelection({ start: null, end: null });
      onChange([null, null]);
    }
  };

  return (
    <div className={styles.calendarContainer}>
      <Calendar
        selectRange
        onChange={onCalendarChange}
        tileDisabled={tileDisabled}
        minDate={new Date()}
      />
      {selection.start && selection.end && (
        <div className={styles.selectedRange}>
          <p>Date de début: {selection.start.toLocaleDateString()}</p>
          <p>Date de fin: {selection.end.toLocaleDateString()}</p>
        </div>
      )}
      {selection.start && !selection.end && (
        <div className={styles.selectedRange}>
          <p>Date de début: {selection.start.toLocaleDateString()}</p>
          <p>Choisissez une date de fin.</p>
        </div>
      )}
    </div>
  );
};

export default AvailabilityCalendar;
