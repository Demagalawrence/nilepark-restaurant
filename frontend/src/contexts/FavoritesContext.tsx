import React, { createContext, ReactNode, useContext, useEffect, useReducer, useState } from 'react';
import { Product } from '@/types';

interface FavoritesState {
  items: Product[];
  itemCount: number;
}

type FavoritesAction =
  | { type: 'ADD_FAVORITE'; payload: Product }
  | { type: 'REMOVE_FAVORITE'; payload: string }
  | { type: 'TOGGLE_FAVORITE'; payload: Product }
  | { type: 'LOAD_FAVORITES'; payload: Product[] }
  | { type: 'CLEAR_FAVORITES' };

const initialState: FavoritesState = {
  items: [],
  itemCount: 0,
};

const favoritesReducer = (state: FavoritesState, action: FavoritesAction): FavoritesState => {
  switch (action.type) {
    case 'ADD_FAVORITE': {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (exists) return state;
      const newItems = [...state.items, action.payload];
      return { items: newItems, itemCount: newItems.length };
    }

    case 'REMOVE_FAVORITE': {
      const newItems = state.items.filter((item) => item.id !== action.payload);
      return { items: newItems, itemCount: newItems.length };
    }

    case 'TOGGLE_FAVORITE': {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (exists) {
        const newItems = state.items.filter((item) => item.id !== action.payload.id);
        return { items: newItems, itemCount: newItems.length };
      }
      const newItems = [...state.items, action.payload];
      return { items: newItems, itemCount: newItems.length };
    }

    case 'LOAD_FAVORITES':
      return { items: action.payload, itemCount: action.payload.length };

    case 'CLEAR_FAVORITES':
      return initialState;

    default:
      return state;
  }
};

interface FavoritesContextType {
  state: FavoritesState;
  addFavorite: (product: Product) => void;
  removeFavorite: (id: string) => void;
  toggleFavorite: (product: Product) => void;
  isFavorite: (id: string) => boolean;
  loadFavorites: (products: Product[]) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(favoritesReducer, initialState);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loadPersistedFavorites = async () => {
      try {
        const storedFavorites = localStorage.getItem('nile_restaurant_favorites') || localStorage.getItem('grocery_favorites');
        if (storedFavorites) {
          const parsedFavorites = JSON.parse(storedFavorites) as Product[];
          dispatch({ type: 'LOAD_FAVORITES', payload: parsedFavorites });
        }
      } catch (error) {
        console.error('Failed to load favorites from storage:', error);
      } finally {
        setIsReady(true);
      }
    };
    loadPersistedFavorites();
  }, []);

  useEffect(() => {
    if (!isReady) return;
    localStorage.setItem('nile_restaurant_favorites', JSON.stringify(state.items));
  }, [state.items, isReady]);

  const addFavorite = (product: Product) => {
    dispatch({ type: 'ADD_FAVORITE', payload: product });
  };

  const removeFavorite = (id: string) => {
    dispatch({ type: 'REMOVE_FAVORITE', payload: id });
  };

  const toggleFavorite = (product: Product) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: product });
  };

  const isFavorite = (id: string): boolean => {
    return state.items.some((item) => item.id === id);
  };

  const loadFavorites = (products: Product[]) => {
    dispatch({ type: 'LOAD_FAVORITES', payload: products });
  };

  const clearFavorites = () => {
    dispatch({ type: 'CLEAR_FAVORITES' });
  };

  return (
    <FavoritesContext.Provider
      value={{
        state,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
        loadFavorites,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
