import React, { useContext, useState } from 'react';
import useInput from '../hooks/useInput';
import { login } from '../utils/api';
import AuthContext from '../contexts/AuthContext';
import LocaleContext from '../contexts/LocaleContext';

function LoginInput() {
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [isLoading, setIsLoading] = useState(false);
  const { onLoginSuccess } = useContext(AuthContext);
  const { locale } = useContext(LocaleContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    const { error, data } = await login({ email, password });
    if (!error) {
      onLoginSuccess(data);
    } else {
      alert(data);
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={onSubmitHandler} className="login-input">
      {isLoading && <p>Loading...</p>}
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
      <button type="submit">{locale === 'id' ? 'Masuk' : 'Login'}</button>
    </form>
  );
}

export default LoginInput;