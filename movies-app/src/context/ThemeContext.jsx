import React, { createContext, useState, useContext, useEffect } from 'react';

/**
 * ThemeContext
 * 
 * @description Context for managing dark/light theme across the app
 * 
 * Usage:
 * 1. Wrap your app with <ThemeProvider>
 * 2. Use const { theme, toggleTheme } = useTheme() in components
 * 
 * @example
 * // In index.js
 * import { ThemeProvider } from './context/ThemeContext';
 * 
 * root.render(
 *   <ThemeProvider>
 *     <App />
 *   </ThemeProvider>
 * );
 */

const ThemeContext = createContext();

// Theme configuration
const themes = {
  light: {
    name: 'light',
    background: '#fff',
    foreground: '#000',
    cardBackground: '#f5f5f5',
    cardForeground: '#333',
    navBackground: '#f0f0f0',
    navForeground: '#000',
    borderColor: '#ddd',
    shadowColor: 'rgba(0, 0, 0, 0.1)',
  },
  dark: {
    name: 'dark',
    background: '#0f0f0f',
    foreground: '#fff',
    cardBackground: '#1a1a1a',
    cardForeground: '#e0e0e0',
    navBackground: '#111',
    navForeground: '#fff',
    borderColor: '#333',
    shadowColor: 'rgba(0, 0, 0, 0.3)',
  },
};

/**
 * ThemeProvider Component
 * Wrap your app with this to enable theming
 */
export const ThemeProvider = ({ children }) => {
  // Get initial theme from localStorage or system preference
  const getInitialTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  };

  const [theme, setTheme] = useState(getInitialTheme());

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const getThemeStyles = () => themes[theme];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, getThemeStyles, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * useTheme Hook
 * 
 * @returns {Object} { theme, toggleTheme, getThemeStyles, themes }
 * 
 * @example
 * const { theme, toggleTheme } = useTheme();
 * 
 * <div style={{ background: theme === 'dark' ? '#000' : '#fff' }}>
 *   <button onClick={toggleTheme}>Toggle Theme</button>
 * </div>
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export default ThemeContext;
