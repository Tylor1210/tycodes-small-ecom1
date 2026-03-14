import React, { createContext, useContext, useEffect, useState } from 'react';
import themeConfig from '../theme-config.json';

type ThemeConfig = typeof themeConfig;

const ThemeContext = createContext<ThemeConfig>(themeConfig);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config] = useState<ThemeConfig>(themeConfig);

  useEffect(() => {
    const root = document.documentElement;
    
    // Set Colors
    root.style.setProperty('--primary', config.colors.primary);
    root.style.setProperty('--secondary', config.colors.secondary);
    root.style.setProperty('--accent', config.colors.accent);
    root.style.setProperty('--background', config.colors.background);
    root.style.setProperty('--text', config.colors.text);
    
    // Set Layout/Typography
    root.style.setProperty('--border-radius', config.layout.borderRadius);
    root.style.setProperty('--font-family', config.typography.fontSans);
    
    // Add Google Font if it's external (simplified for now)
    // In a real app, we might dynamically inject a <link> tag here
  }, [config]);

  return (
    <ThemeContext.Provider value={config}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
