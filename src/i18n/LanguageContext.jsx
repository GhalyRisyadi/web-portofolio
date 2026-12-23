import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import id from './locales/id.json';
import en from './locales/en.json';

const dictionaries = { id, en };
const resolve = (dict, key) => key.split('.').reduce((value, part) => value?.[part], dict);

function detectLang() {
  try {
    const saved = localStorage.getItem('porto_lang');
    if (saved in dictionaries) return saved;
  } catch { /* localStorage bisa dinonaktifkan browser */ }
  return navigator.language?.startsWith('id') ? 'id' : 'en';
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectLang);
  const [switchCount, setSwitchCount] = useState(0);

  useEffect(() => {
    try { localStorage.setItem('porto_lang', lang); } catch { /* abaikan */ }
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const t = (key) => {
      const found = resolve(dictionaries[lang], key) ?? resolve(dictionaries.en, key);
      if (found === undefined && import.meta.env.DEV) {
        console.warn(`[i18n] key tidak ditemukan: ${key}`);
      }
      return found ?? key;
    };
    const tIn = (code, key) => resolve(dictionaries[code], key) ?? key;
    const toggleLanguage = () => {
      setLang((l) => (l === 'id' ? 'en' : 'id'));
      setSwitchCount((c) => c + 1);
    };
    return { lang, t, tIn,toggleLanguage, switchCount };
  }, [lang, switchCount]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);