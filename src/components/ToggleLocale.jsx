import React, { useContext } from 'react';
import LocaleContext from '../contexts/LocaleContext';
import { FaGlobe } from 'react-icons/fa';

function ToggleLocale() {
  const { locale, toggleLocale } = useContext(LocaleContext);

  return (
    <button className="toggle-locale" onClick={toggleLocale} aria-label="Toggle language">
      <FaGlobe />
    </button>
  );
}

export default ToggleLocale;