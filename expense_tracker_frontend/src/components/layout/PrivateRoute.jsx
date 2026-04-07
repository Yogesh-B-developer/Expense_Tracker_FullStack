import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Spinner from '../common/Spinner';

// Protects private routes. Redirects to /login if not authenticated.
const PrivateRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Spinner />;

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
