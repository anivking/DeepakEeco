
import { TouristPlace } from './types';

export const DRIVER_INFO = {
  name: "Deepak Gehlot",
  phone: "+91 85170 81171",
  whatsapp: "918517081171",
  address: "Neemuch, Madhya Pradesh",
  instagram: "deepakgehlot_eeco",
  photo: "https://i.ibb.co/0WZzcZr/image.png",
  experience: "7+ Years",
  trips: "1250+",
  languages: ["Hindi", "Malwi"],
  verified: true
};

export const PRICING = {
  perKm: 11,
  baseFare: 0,
};

export const VEHICLE_INFO = {
  model: "Maruti Eeco 2024",
  type: "7 Seater Premium",
  capacity: "6 + 1 Pilot",
  features: ["Powerful Dual AC", "Safe Roof Carrier", "Extra Legroom", "High-Quality Audio", "Sanitized Daily"]
};

// Row 1: Spiritual & Religious
export const PLACES_SPIRITUAL: TouristPlace[] = [
  {
    id: 's1',
    name: 'Sawariya Seth',
    nameHi: 'श्री साँवलिया सेठ मंदिर',
    distance: 45,
    image: 'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&q=80&w=800',
    description: 'Divine Krishna temple near Mandaphiya.',
    mapUrl: 'https://www.google.com/maps/search/Sawariya+Seth+Mandir'
  },
  {
    id: 's2',
    name: 'Pashupatinath',
    nameHi: 'श्री पशुपतिनाथ मंदसौर',
    distance: 55,
    image: 'https://images.unsplash.com/photo-1621244249243-437bda21883c?auto=format&fit=crop&q=80&w=800',
    description: 'Unique 8-faced idol of Lord Shiva.',
    mapUrl: 'https://www.google.com/maps/search/Pashupatinath+Temple+Mandsaur'
  },
  {
    id: 's3',
    name: 'Mahakal Ujjain',
    nameHi: 'श्री महाकालेश्वर ज्योतिर्लिंग',
    distance: 190,
    image: 'https://images.unsplash.com/photo-1600100397608-f09075ec9092?auto=format&fit=crop&q=80&w=800',
    description: 'World famous Bhasma Aarti and Mahakal Lok.',
    mapUrl: 'https://www.google.com/maps/search/Mahakaleshwar+Ujjain'
  }
];

// Row 2: Heritage & Nature
export const PLACES_HERITAGE: TouristPlace[] = [
  {
    id: 'h1',
    name: 'Chittorgarh Fort',
    nameHi: 'चित्तौड़गढ़ दुर्ग',
    distance: 60,
    image: 'https://images.unsplash.com/photo-1590050752117-23a9d7fc20c2?auto=format&fit=crop&q=80&w=800',
    description: 'Pride of Rajput history and India\'s largest fort.',
    mapUrl: 'https://www.google.com/maps/search/Chittorgarh+Fort'
  },
  {
    id: 'h2',
    name: 'Udaipur City',
    nameHi: 'उदयपुर लेक सिटी',
    distance: 140,
    image: 'https://images.unsplash.com/photo-1594911776949-a20c99f9776b?auto=format&fit=crop&q=80&w=800',
    description: 'Romantic lakes and majestic palaces of Mewar.',
    mapUrl: 'https://www.google.com/maps/search/Lake+Pichola+Udaipur'
  },
  {
    id: 'h3',
    name: 'Gandhi Sagar',
    nameHi: 'गांधी सागर बांध',
    distance: 100,
    image: 'https://images.unsplash.com/photo-1506477331477-33d6d8b3dc66?auto=format&fit=crop&q=80&w=800',
    description: 'Massive reservoir on the Chambal river.',
    mapUrl: 'https://www.google.com/maps/search/Gandhi+Sagar+Dam'
  }
];

// Row 3: Nearby Cities & Quick Trips
export const PLACES_NEARBY: TouristPlace[] = [
  {
    id: 'n1',
    name: 'Kota Riverfront',
    nameHi: 'कोटा रिवरफ्रंट',
    distance: 150,
    image: 'https://images.unsplash.com/photo-1545105511-923f63f29e07?auto=format&fit=crop&q=80&w=800',
    description: 'Stunning heritage riverfront on Chambal.',
    mapUrl: 'https://www.google.com/maps/search/Kota+Heritage+Riverfront'
  },
  {
    id: 'n2',
    name: 'Indore City',
    nameHi: 'इन्दौर शहर',
    distance: 270,
    image: 'https://images.unsplash.com/photo-1589308454676-47000e470817?auto=format&fit=crop&q=80&w=800',
    description: 'Cleanest city of India and food capital.',
    mapUrl: 'https://www.google.com/maps/search/Indore+City'
  }
];

export const TOURIST_PLACES = [...PLACES_SPIRITUAL, ...PLACES_HERITAGE, ...PLACES_NEARBY];

export const RATE_LIST = [
  { route: 'Neemuch ⇌ Ujjain', estKm: 190, price: '₹2,090', note: 'One Way' },
  { route: 'Neemuch ⇌ Chittor', estKm: 60, price: '₹660', note: 'One Way' },
  { route: 'Neemuch ⇌ Udaipur', estKm: 140, price: '₹1,540', note: 'One Way' },
  { route: 'Neemuch ⇌ Kota', estKm: 150, price: '₹1,650', note: 'One Way' },
  { route: 'Neemuch ⇌ Indore', estKm: 270, price: '₹2,970', note: 'One Way' },
];

export const GALLERY_IMAGES = [
  'https://i.ibb.co/GfRmFTbB/image.png',
  'https://i.ibb.co/gLkpkS1P/image.png',
  'https://i.ibb.co/sdJWKnVX/image.png',
];

export const NOTIFICATIONS = [
  { id: 1, title: 'Limited Time!', text: 'Book your family trip at just ₹11/km.', type: 'offer' },
];
