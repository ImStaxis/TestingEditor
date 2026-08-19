import { create } from 'zustand';
import { ThemeId } from '../types/editor';

interface ThemeState {
  currentTheme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

const THEME_STORAGE_KEY = 'testing_editor_theme';

export const useThemeStore = create<ThemeState>((set) => {
  const savedTheme = (localStorage.getItem(THEME_STORAGE_KEY) as ThemeId) || 'theme-dark-blue';
  
  // Apply initial theme class to HTML element
  document.documentElement.className = savedTheme;

  return {
    currentTheme: savedTheme,
    setTheme: (theme: ThemeId) => {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
      document.documentElement.className = theme;
      set({ currentTheme: theme });
    },
  };
});
