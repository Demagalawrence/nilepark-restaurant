export interface Product {
  id: string;
  name: string;
  price: number;
  weight: string;
  image: string;
  category: string;
  description?: string;
  rating?: number;
  inStock?: boolean;
  spicy?: boolean;
  isChefSpecial?: boolean;
  preparationTime?: string;
  dietary?: string[];
  portion?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  weight?: string;
  image: string;
  quantity: number;
  restaurantId?: string;
  notes?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  tagline?: string;
  image: string;
  rating: number;
  reviewCount?: number;
  deliveryFee: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  address: string;
  cuisines: string[];
  menu: Product[];
  openingHours?: string;
  phone?: string;
}
