'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, translations, Translations, rtlLanguages } from '@/lib/translations';

type Theme = 'light' | 'dark';
type Direction = 'ltr' | 'rtl';

interface ThemeContextType {
  theme: Theme;
  direction: Direction;
  language: Language;
  t: Translations;
  toggleTheme: () => void;
  toggleDirection: () => void;
  changeLanguage: (lang: Language) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [direction, setDirection] = useState<Direction>('ltr');
  const [language, setLanguage] = useState<Language>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load saved preferences
    const savedTheme = localStorage.getItem('theme') as Theme || 'light';
    const savedLanguage = localStorage.getItem('language') as Language || 'en';
    
    setTheme(savedTheme);
    setLanguage(savedLanguage);
    
    // Auto-set direction based on language
    const isRTL = rtlLanguages.includes(savedLanguage);
    setDirection(isRTL ? 'rtl' : 'ltr');
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const root = document.documentElement;
    
    // Apply theme
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);

    // Apply direction
    root.setAttribute('dir', direction);
    localStorage.setItem('direction', direction);
  }, [theme, direction, mounted]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleDirection = () => {
    setDirection(prev => prev === 'ltr' ? 'rtl' : 'ltr');
  };

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    
    // Auto-switch to RTL for Arabic and Urdu
    const isRTL = rtlLanguages.includes(lang);
    setDirection(isRTL ? 'rtl' : 'ltr');
  };

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      direction, 
      language,
      t: translations[language],
      toggleTheme, 
      toggleDirection,
      changeLanguage 
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
