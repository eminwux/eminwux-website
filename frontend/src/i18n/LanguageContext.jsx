import React, { createContext, useContext, useEffect } from 'react';
import { en, es } from './translations';
import { localizedPath } from './routes';

const translations = { en, es };
const LanguageContext = createContext(null);

function getNestedValue(obj, path) {
  return path.split('.').reduce((value, key) => value?.[key], obj);
}

export function LanguageProvider({ children, lang = 'en', path = '/', alternates = [] }) {
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('eminwux:language-change', { detail: { lang } }));
  }, [lang]);

  const t = (key) => getNestedValue(translations[lang], key) ?? getNestedValue(en, key) ?? key;
  const link = (href) => localizedPath(href, lang);

  return (
    <LanguageContext.Provider value={{ lang, path, alternates, t, link }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}
