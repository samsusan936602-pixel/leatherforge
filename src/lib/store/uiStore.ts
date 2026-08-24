import { create } from 'zustand';

interface UIState {
  mobileMenuOpen: boolean;
  searchOpen: boolean;
  filterOpen: boolean;
  cookieConsent: boolean;
  toggleMobileMenu: (open?: boolean) => void;
  toggleSearch: (open?: boolean) => void;
  toggleFilter: (open?: boolean) => void;
  setCookieConsent: (value: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  mobileMenuOpen: false,
  searchOpen: false,
  filterOpen: false,
  cookieConsent: false,
  toggleMobileMenu: (open) => set((s) => ({ mobileMenuOpen: open ?? !s.mobileMenuOpen })),
  toggleSearch: (open) => set((s) => ({ searchOpen: open ?? !s.searchOpen })),
  toggleFilter: (open) => set((s) => ({ filterOpen: open ?? !s.filterOpen })),
  setCookieConsent: (value) => set({ cookieConsent: value }),
}));
