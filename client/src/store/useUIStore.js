import { create } from 'zustand';

export const useUIStore = create((set) => ({
  isMobileMenuOpen: false,
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  activeProjectModal: null,
  openProjectModal: (project) => set({ activeProjectModal: project }),
  closeProjectModal: () => set({ activeProjectModal: null }),

  activeCategory: 'All',
  setActiveCategory: (category) => set({ activeCategory: category }),
}));
