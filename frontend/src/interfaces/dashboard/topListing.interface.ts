// Interface pour un listing dans le top 10
export interface TopListing {
  id: number;
  title: string;
  description: string;
  propertytype: string;
  price: number;
  country: string;
  bookings: Array<{ id: number }>;
}
