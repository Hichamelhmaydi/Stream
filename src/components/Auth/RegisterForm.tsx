import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { validateEmail, validatePassword, validateUsername } from '../../utils/validation';
import { useNavigate } from 'react-router-dom';

const RegisterForm: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const validateForm = (): boolean => {
    let isValid = true;

    if (!username) {
      setUsernameError('Nom d\'utilisateur est requis');
      isValid = false;
    } else if (!validateUsername(username)) {
      setUsernameError('Minimum 3 caractères');
      isValid = false;
    } else {
      setUsernameError('');
    }

    if (!email) {
      setEmailError('Email est requis');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Email invalide');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('Mot de passe est requis');
      isValid = false;
    } else if (!validatePassword(password)) {
      setPasswordError('Minimum 6 caractères');
      isValid = false;
    } else {
      setPasswordError('');
    }

    if (!confirmPassword) {
      setConfirmPasswordError('Confirmation requise');
      isValid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('Les mots de passe ne correspondent pas');
      isValid = false;
    } else {
      setConfirmPasswordError('');
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    const success = await register(username, email, password);
    if (success) {
      navigate('/');
    } else {
      setError('Cet email est déjà utilisé');
    }
  };

  const handleInputChange = (
    setter: React.Dispatch<React.SetStateAction<string>>,
    errorSetter: React.Dispatch<React.SetStateAction<string>>
  ) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(e.target.value);
    if (errorSetter) {
      errorSetter('');
    }
  };

  return (
    <div className="auth-form">
      <h2>Inscription</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Nom d'utilisateur</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={handleInputChange(setUsername, setUsernameError)}
            className={usernameError ? 'error' : ''}
            placeholder="john_doe"
          />
          {usernameError && <span className="field-error">{usernameError}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={handleInputChange(setEmail, setEmailError)}
            className={emailError ? 'error' : ''}
            placeholder="votre@email.com"
          />
          {emailError && <span className="field-error">{emailError}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="password">Mot de passe</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={handleInputChange(setPassword, setPasswordError)}
            className={passwordError ? 'error' : ''}
            placeholder="••••••••"
          />
          {passwordError && <span className="field-error">{passwordError}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={handleInputChange(setConfirmPassword, setConfirmPasswordError)}
            className={confirmPasswordError ? 'error' : ''}
            placeholder="••••••••"
          />
          {confirmPasswordError && <span className="field-error">{confirmPasswordError}</span>}
        </div>
        <button type="submit" className="btn btn-primary">
          S'inscrire
        </button>
      </form>
      <p className="auth-switch">
        Déjà un compte ? <a href="/login">Se connecter</a>
      </p>
    </div>
  );
};

export default RegisterForm;