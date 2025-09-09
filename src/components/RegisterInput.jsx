import React, { useContext, useState } from 'react';
import useInput from '../hooks/useInput';
import { register } from '../utils/api';
import LocaleContext from '../contexts/LocaleContext';

function RegisterInput() {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');
  const [isLoading, setIsLoading] = useState(false);
  const { locale } = useContext(LocaleContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert(locale === 'id' ? 'Kata sandi tidak cocok.' : 'Passwords do not match.');
      return;
    }

    setIsLoading(true);
    const { error, data } = await register({ name, email, password });
    if (!error) {
      alert(locale === 'id' ? 'Pendaftaran berhasil! Silakan masuk.' : 'Registration successful! Please login.');
    } else {
      alert(data);
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={onSubmitHandler} className="register-input">
      {isLoading && <p>Loading...</p>}
      <input
        type="text"
        placeholder={locale === 'id' ? 'Nama' : 'Name'}
        value={name}
        onChange={onNameChange}
      />
      <input
        type="email"
        placeholder={locale === 'id' ? 'Email' : 'Email'}
        value={email}
        onChange={onEmailChange}
      />
      <input
        type="password"
        placeholder={locale === 'id' ? 'Kata Sandi' : 'Password'}
        value={password}
        onChange={onPasswordChange}
      />
      <input
        type="password"
        placeholder={locale === 'id' ? 'Konfirmasi Kata Sandi' : 'Confirm Password'}
        value={confirmPassword}
        onChange={onConfirmPasswordChange}
      />
      <button type="submit">{locale === 'id' ? 'Daftar' : 'Register'}</button>
    </form>
  );
}

export default RegisterInput;