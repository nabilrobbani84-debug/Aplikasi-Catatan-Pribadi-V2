import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import LocaleContext from '../contexts/LocaleContext';

function NotFoundPage() {
  const { locale } = useContext(LocaleContext);

  return (
    <div className="not-found-page">
      <h2>404</h2>
      <p>
        {locale === 'id' 
          ? 'Halaman yang Anda cari tidak ditemukan.' 
          : 'The page you are looking for was not found.'}
      </p>
      <Link to="/">{locale === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}</Link>
    </div>
  );
}

export default NotFoundPage;