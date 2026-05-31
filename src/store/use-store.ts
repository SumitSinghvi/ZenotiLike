import { create } from "zustand";
import type { Service, Shop, Barber } from "@/lib/mock-data";

interface CartItem extends Service {
  quantity: number;
}

export interface Booking {
  id: string;
  shop: Shop;
  barber: Barber;
  date: Date;
  time: string;
  services: CartItem[];
  totalPrice: number;
  status: "upcoming" | "completed" | "cancelled";
}

interface AppState {
  cart: CartItem[];
  bookings: Booking[];
  currentShop: Shop | null;
  selectedBarber: Barber | null;
  selectedDate: Date | null;
  selectedTime: string | null;
  
  // Actions
  addToCart: (service: Service, shop: Shop) => void;
  removeFromCart: (serviceId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  
  setBarber: (barber: Barber | null) => void;
  setDate: (date: Date | null) => void;
  setTime: (time: string | null) => void;
  
  checkout: () => void;
  cancelBooking: (bookingId: string) => void;
}

export const useStore = create<AppState>((set, get) => ({
  cart: [],
  bookings: [],
  currentShop: null,
  selectedBarber: null,
  selectedDate: null,
  selectedTime: null,
  
  addToCart: (service, shop) => set((state) => {
    // If adding from a different shop, clear cart first
    if (state.currentShop && state.currentShop.id !== shop.id) {
      return {
        currentShop: shop,
        cart: [{ ...service, quantity: 1 }]
      };
    }
    
    // Check if already in cart
    const existing = state.cart.find((item) => item.id === service.id);
    if (existing) {
      // Barbershop services typically don't need quantity > 1, but we support it
      return {
        currentShop: shop,
        cart: state.cart.map(item => 
          item.id === service.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        )
      };
    }
    
    return {
      currentShop: shop,
      cart: [...state.cart, { ...service, quantity: 1 }]
    };
  }),
  
  removeFromCart: (serviceId) => set((state) => {
    const updatedCart = state.cart.filter(item => item.id !== serviceId);
    return {
      cart: updatedCart,
      currentShop: updatedCart.length === 0 ? null : state.currentShop
    };
  }),
  
  clearCart: () => set({ 
    cart: [], 
    currentShop: null,
    selectedBarber: null,
    selectedDate: null,
    selectedTime: null
  }),
  
  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  },
  
  setBarber: (barber) => set({ selectedBarber: barber }),
  setDate: (date) => set({ selectedDate: date }),
  setTime: (time) => set({ selectedTime: time }),
  
  checkout: () => {
    const state = get();
    if (!state.currentShop || !state.selectedBarber || !state.selectedDate || !state.selectedTime) return;
    
    const newBooking: Booking = {
      id: Math.random().toString(36).substring(7),
      shop: state.currentShop,
      barber: state.selectedBarber,
      date: state.selectedDate,
      time: state.selectedTime,
      services: [...state.cart],
      totalPrice: state.getCartTotal(),
      status: "upcoming"
    };

    set((s) => ({ bookings: [...s.bookings, newBooking] }));
    get().clearCart();
  },

  cancelBooking: (bookingId) => set((state) => ({
    bookings: state.bookings.map(b => 
      b.id === bookingId ? { ...b, status: "cancelled" } : b
    )
  }))
}));
