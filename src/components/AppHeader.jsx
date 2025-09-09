import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthContext from '../contexts/AuthContext';
import LocaleContext from '../contexts/LocaleContext';
import ThemeContext from '../contexts/ThemeContext';
import ToggleLocale from './ToggleLocale';
import ToggleTheme from './ToggleTheme';
// Import ikon yang relevan
import { FaArchive, FaSignOutAlt, FaSun, FaMoon, FaGlobe, FaHome } from 'react-icons/fa';

function AppHeader() {
  const { authedUser, onLogout } = useContext(AuthContext);
  const { locale } = useContext(LocaleContext);
  const location = useLocation();

  if (!authedUser) {
    return (
      <header className="app-header">
        <h1>
          <Link to="/">
            {locale === 'id' ? 'Aplikasi Catatan' : 'Notes App'}
          </Link>
        </h1>
        <div className="header-actions">
          <ToggleLocale />
          <ToggleTheme />
        </div>
      </header>
    );
  }

  return (
    <header className="app-header">
      <h1>
        <Link to="/">{locale === 'id' ? 'Aplikasi Catatan' : 'Notes App'}</Link>
      </h1>
      <div className="header-actions">
        {location.pathname === '/' ? (
          <Link to="/archives" className="header-link">
            <FaArchive size={20} />
            <span>{locale === 'id' ? 'Terarsip' : 'Archived'}</span>
          </Link>
        ) : (
          <Link to="/" className="header-link">
            <FaHome size={20} />
            <span>{locale === 'id' ? 'Aktif' : 'Active'}</span>
          </Link>
        )}
        <ToggleLocale />
        <ToggleTheme />
        <span className="user-name">{authedUser.name}</span>
        <button type="button" onClick={onLogout} aria-label="Logout">
          <FaSignOutAlt size={20} />
        </button>
      </div>
    </header>
  );
}

export default AppHeader;