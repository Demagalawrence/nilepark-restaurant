import React, { createContext, ReactNode, useContext, useEffect, useReducer } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER_START' }
  | { type: 'REGISTER_SUCCESS'; payload: User }
  | { type: 'REGISTER_FAILURE' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
    case 'REGISTER_START':
      return { ...state, isLoading: true };

    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      return { user: action.payload, isAuthenticated: true, isLoading: false };

    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
      return { user: null, isAuthenticated: false, isLoading: false };

    case 'LOGOUT':
      return { user: null, isAuthenticated: false, isLoading: false };

    case 'UPDATE_USER':
      return { ...state, user: state.user ? { ...state.user, ...action.payload } : null };

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    default:
      return state;
  }
};

interface AuthContextType {
  state: AuthState;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id'> & { password: string }) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const storedUser = localStorage.getItem('nile_restaurant_user') || localStorage.getItem('grocery_user');
        if (storedUser) {
          dispatch({ type: 'LOGIN_SUCCESS', payload: JSON.parse(storedUser) });
        } else {
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      } catch (error) {
        console.error('Failed to load user session:', error);
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };
    loadSession();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' });
    try {
      await delay(1000);
      if (email && password) {
        const mockUser: User = {
          id: '1',
          name: 'John Doe',
          email,
          phone: '+1234567890',
          address: '',
        };
        localStorage.setItem('grocery_user', JSON.stringify(mockUser));
        dispatch({ type: 'LOGIN_SUCCESS', payload: mockUser });
        return true;
      }
      dispatch({ type: 'LOGIN_FAILURE' });
      return false;
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      return false;
    }
  };

  const register = async (userData: Omit<User, 'id'> & { password: string }): Promise<boolean> => {
    dispatch({ type: 'REGISTER_START' });
    try {
      await delay(1000);
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        address: userData.address,
      };
      localStorage.setItem('nile_restaurant_user', JSON.stringify(newUser));
      dispatch({ type: 'REGISTER_SUCCESS', payload: newUser });
      return true;
    } catch (error) {
      dispatch({ type: 'REGISTER_FAILURE' });
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('nile_restaurant_user');
    dispatch({ type: 'LOGOUT' });
  };

  const updateUser = (userData: Partial<User>) => {
    dispatch({ type: 'UPDATE_USER', payload: userData });
    if (state.user) {
      const updatedUser = { ...state.user, ...userData };
      localStorage.setItem('grocery_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ state, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
