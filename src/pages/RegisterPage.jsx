import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import RegisterInput from '../components/RegisterInput';
import LocaleContext from '../contexts/LocaleContext';

function RegisterPage() {
  const { locale } = useContext(LocaleContext);

  return (
    <div className="register-page">
      <h2>{locale === 'id' ? 'Halaman Registrasi' : 'Registration Page'}</h2>
      <RegisterInput />
      <p>
        {locale === 'id' ? 'Sudah punya akun? ' : 'Already have an account? '}
        <Link to="/login">{locale === 'id' ? 'Masuk di sini' : 'Login here'}</Link>
      </p>
    </div>
  );
}

export default RegisterPage;