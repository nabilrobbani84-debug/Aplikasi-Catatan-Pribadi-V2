import React, { useContext } from 'react';
import ThemeContext from '../contexts/ThemeContext';
import { FaSun, FaMoon } from 'react-icons/fa';

function ToggleTheme() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button className="toggle-theme" onClick={toggleTheme} aria-label="Toggle theme">
      {theme === 'dark' ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default ToggleTheme;