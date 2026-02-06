import React from 'react';
import RegisterForm from '../components/Auth/RegisterForm';
import './AuthPages.css';

const RegisterPage: React.FC = () => {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;