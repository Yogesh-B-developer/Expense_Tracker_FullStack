import React from 'react';
import { Navigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import useAuth from '../hooks/useAuth';

const LoginPage = () => {
  const { isAuthenticated } = useAuth();

  // Already logged in → redirect to dashboard
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <div className="auth-page">
      <LoginForm />
    </div>
  );
};

export default LoginPage;
