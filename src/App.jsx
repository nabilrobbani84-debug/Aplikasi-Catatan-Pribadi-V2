import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import AppHeader from './components/AppHeader';
import Loading from './components/Loading';
import HomePage from './pages/HomePage';
import ArchivePage from './pages/ArchivePage';
import AddPage from './pages/AddPage';
import DetailPage from './pages/DetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';
import Navigation from './components/Navigation';
import { getUserLogged, putAccessToken } from './utils/api';
import ThemeContext from './contexts/ThemeContext';
import LocaleContext from './contexts/LocaleContext';
import AuthContext from './contexts/AuthContext';
import useTheme from './hooks/useTheme';
import useLocale from './hooks/useLocale';

function App() {
  const [authedUser, setAuthedUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await getUserLogged();
      setAuthedUser(data);
      setInitializing(false);
    };
    fetchUser();
  }, []);

  const onLoginSuccess = async ({ accessToken }) => {
    putAccessToken(accessToken);
    const { data } = await getUserLogged();
    setAuthedUser(data);
  };

  const onLogout = () => {
    setAuthedUser(null);
    putAccessToken('');
    navigate('/login');
  };

  const authContextValue = useMemo(() => {
    return {
      authedUser,
      onLoginSuccess,
      onLogout,
    };
  }, [authedUser]);

  if (initializing) {
    return <Loading />;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <LocaleContext.Provider value={{ locale, toggleLocale }}>
        <AuthContext.Provider value={authContextValue}>
          <div className="app-container">
            <AppHeader />
            <main>
              {authedUser ? (
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/archives" element={<ArchivePage />} />
                  <Route path="/notes/new" element={<AddPage />} />
                  <Route path="/notes/:id" element={<DetailPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              ) : (
                <Routes>
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/*" element={<LoginPage />} />
                </Routes>
              )}
            </main>
            {authedUser && <Navigation />}
          </div>
        </AuthContext.Provider>
      </LocaleContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;