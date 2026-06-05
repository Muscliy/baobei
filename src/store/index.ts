import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
}

export interface Filing {
  id: string;
  products: Product[];
  reporter: string;
  purchaserName: string;
  purchaserCompany: string;
  durationDays: number;
  status: 'active' | 'expired';
  createdAt: string;
}

interface AppState {
  user: { phone: string } | null;
  login: (phone: string) => void;
  logout: () => void;
  
  preselectedProducts: Product[];
  addPreselectedProduct: (product: Product) => void;
  removePreselectedProduct: (productId: string) => void;
  clearPreselected: () => void;
  
  filings: Filing[];
  addFiling: (filing: Omit<Filing, 'id' | 'createdAt' | 'status'>) => void;
  expireFiling: (id: string) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  login: (phone) => set({ user: { phone } }),
  logout: () => set({ user: null }),
  
  preselectedProducts: [],
  addPreselectedProduct: (product) => 
    set((state) => ({ 
      preselectedProducts: state.preselectedProducts.find(p => p.id === product.id) 
        ? state.preselectedProducts 
        : [...state.preselectedProducts, product] 
    })),
  removePreselectedProduct: (productId) => 
    set((state) => ({ preselectedProducts: state.preselectedProducts.filter(p => p.id !== productId) })),
  clearPreselected: () => set({ preselectedProducts: [] }),
  
  filings: [],
  addFiling: (filing) => 
    set((state) => ({ 
      filings: [
        { 
          ...filing, 
          id: Math.random().toString(36).substring(2, 9), 
          createdAt: new Date().toISOString(),
          status: 'active' 
        },
        ...state.filings
      ] 
    })),
  expireFiling: (id) => 
    set((state) => ({
      filings: state.filings.map(f => f.id === id ? { ...f, status: 'expired' } : f)
    }))
}));
