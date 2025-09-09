import { useState, useMemo } from 'react';

function useLocale() {
  const [locale, setLocale] = useState(localStorage.getItem('locale') || 'id');

  const toggleLocale = () => {
    setLocale((prevLocale) => {
      const newLocale = prevLocale === 'id' ? 'en' : 'id';
      localStorage.setItem('locale', newLocale);
      return newLocale;
    });
  };

  const localeContextValue = useMemo(() => {
    return {
      locale,
      toggleLocale,
    };
  }, [locale]);

  return localeContextValue;
}

export default useLocale;