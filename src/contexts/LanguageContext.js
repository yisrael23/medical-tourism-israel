import React, { createContext, useContext, useState, useEffect } from 'react';
import i18n from '../i18n';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(i18n.language);
  const [direction, setDirection] = useState(i18n.dir(i18n.language));

  useEffect(() => {
    // Function to handle language change
    const handleLanguageChange = (lng) => {
      setLanguage(lng);
      setDirection(i18n.dir(lng));
      // Update the document direction
      document.documentElement.setAttribute('dir', i18n.dir(lng));
      document.documentElement.setAttribute('lang', lng);
    };

    // Initialize direction
    handleLanguageChange(i18n.language);

    // Listen for language changes
    i18n.on('languageChanged', handleLanguageChange);

    // Cleanup listener
    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const value = {
    language,
    direction,
    changeLanguage
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};