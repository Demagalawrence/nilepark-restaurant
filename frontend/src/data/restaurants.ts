import { Restaurant } from '@/types';
import { mockProducts } from './products';

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'REST-001',
    name: 'Nile Restaurant',
    tagline: 'Fine Dining, Charcoal Grill & Riverside Flavors',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewCount: 428,
    deliveryFee: 2.5,
    deliveryTimeMin: 25,
    deliveryTimeMax: 40,
    address: 'Plot 18 Nile Crescent & Waterfront, Kampala',
    phone: '+256 700 123 456',
    openingHours: 'Mon - Sun: 11:30 AM - 11:30 PM',
    cuisines: ['Charcoal Grill', 'Nile Catch', 'African Fine Dining', 'Artisan Desserts'],
    menu: mockProducts,
  },
  {
    id: 'REST-002',
    name: 'Nile Riverside Terrace & Bar',
    tagline: 'Sunset Cocktails & River Catch Tapas',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewCount: 295,
    deliveryFee: 2.5,
    deliveryTimeMin: 20,
    deliveryTimeMax: 35,
    address: 'Pier Point, Jinja Riverfront, Kampala',
    phone: '+256 700 789 101',
    openingHours: 'Tue - Sun: 1:00 PM - 12:00 AM',
    cuisines: ['Tapas', 'Cocktails', 'Seafood', 'Grill'],
    menu: mockProducts.filter((p) => p.category === 'Starters' || p.category === 'Beverages' || p.category === 'Nile Catch'),
  },
  {
    id: 'REST-003',
    name: 'Nile Private Dining & Cellar',
    tagline: 'Exclusive VIP Dining & Curated Wine Pairings',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewCount: 164,
    deliveryFee: 3.5,
    deliveryTimeMin: 30,
    deliveryTimeMax: 45,
    address: 'The Reserve Villa, Kololo, Kampala',
    phone: '+256 700 334 556',
    openingHours: 'Daily: 6:00 PM - 11:00 PM (By Reservation)',
    cuisines: ['Chef Tasting', 'Steaks', 'Wine Cellar', 'Luwombo'],
    menu: mockProducts.filter((p) => p.category === 'Charcoal Grill' || p.category === 'African Curations' || p.category === 'Desserts'),
  },
];

export const getRestaurantById = (id: string): Restaurant | undefined =>
  RESTAURANTS.find((r) => r.id === id) || RESTAURANTS[0];

