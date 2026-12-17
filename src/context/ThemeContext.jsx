import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('northcut_theme') || 'midnight';
  });

  const [snowEnabled, setSnowEnabled] = useState(() => {
    const saved = localStorage.getItem('northcut_snow');
    return saved === null ? true : saved === 'true';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('northcut_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('northcut_snow', String(snowEnabled));
  }, [snowEnabled]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'midnight' ? 'light' : 'midnight'));
  };

  const toggleSnow = () => {
    setSnowEnabled((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, snowEnabled, toggleSnow }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
