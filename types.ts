
export interface TouristPlace {
  id: string;
  name: string;
  nameHi: string;
  distance: number;
  image: string;
  description: string;
  mapUrl: string;
}

export interface BookingDetails {
  customerName: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  tripType: 'one-way' | 'round-trip';
  passengers: number;
  distance: number;
  totalFare: number;
  tollEstimate: number;
}

export type ViewType = 'home' | 'book' | 'places' | 'driver' | 'contact' | 'offers' | 'ratelist' | 'gallery' | 'about';
