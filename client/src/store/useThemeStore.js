import { create } from 'zustand';

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem('portfolio_theme') || 'light',
  toggleTheme: () =>
    set((state) => {
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('portfolio_theme', nextTheme);
      if (nextTheme === 'dark') {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      }
      return { theme: nextTheme };
    }),
}));
