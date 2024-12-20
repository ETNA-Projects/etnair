export interface BookingData {
  moisAnnee: string;
  nombreDeReservations: number;
  reservationsParType: {
    [key: string]: number;
  };
} 