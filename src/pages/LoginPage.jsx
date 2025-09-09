import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import LoginInput from '../components/LoginInput';
import LocaleContext from '../contexts/LocaleContext';

function LoginPage() {
  const { locale } = useContext(LocaleContext);

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>{locale === 'id' ? 'Yuk, login untuk menggunakan aplikasi.' : 'Login to use the app.'}</h2>
        <LoginInput />
        <p>
          {locale === 'id' ? 'Belum punya akun? ' : 'Don\'t have an account yet? '}
          <Link to="/register">{locale === 'id' ? 'Daftar di sini' : 'Register here'}</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;