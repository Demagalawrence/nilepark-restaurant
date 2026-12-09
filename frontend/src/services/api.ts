import { Restaurant } from '@/types';
import { RESTAURANTS } from '@/data/restaurants';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class ApiService {
  async getRestaurantById(id: string): Promise<ApiResponse<Restaurant>> {
    await delay(50);
    const restaurant = RESTAURANTS.find((r) => r.id === id);
    if (!restaurant) {
      return { success: false, message: 'Restaurant not found', data: ({} as Restaurant) };
    }
    return { success: true, data: restaurant };
  }

  async validatePromoCode(code: string): Promise<ApiResponse<{ discount: number; message: string }>> {
    await delay(300);

    const validCodes: Record<string, { discount: number; message: string }> = {
      NILEVIP: { discount: 25, message: 'Nile VIP 25% Dining discount applied!' },
      TASTY12: { discount: 20, message: '20% Chef special discount applied!' },
      FIRST10: { discount: 10, message: '10% Welcome to Nile discount applied!' },
      SAVE15: { discount: 15, message: '15% Riverside dining discount applied!' },
    };

    const promo = validCodes[code.toUpperCase()];
    if (promo) {
      return { success: true, data: promo };
    }
    return { success: false, message: 'Invalid promo code. Try NILEVIP or TASTY12', data: { discount: 0, message: 'Invalid promo code' } };
  }
}

export const apiService = new ApiService();
