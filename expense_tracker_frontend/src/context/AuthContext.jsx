import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../api/axiosConfig';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(null);
  const [loading, setLoading] = useState(true);

  // On app load: restore session from localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser  = localStorage.getItem('user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // LOGIN: call API, store token + user in localStorage and state
  const login = useCallback(async (credentials) => {
    const res = await authAPI.login(credentials);
    const { token, ...userData } = res.data.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user',  JSON.stringify(userData));
    setToken(token);
    setUser(userData);
    return userData;
  }, []);

  // REGISTER: call API, store token + user in localStorage and state
  const register = useCallback(async (data) => {
    const res = await authAPI.register(data);
    const { token, ...userData } = res.data.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user',  JSON.stringify(userData));
    setToken(token);
    setUser(userData);
    return userData;
  }, []);

  // LOGOUT: clear localStorage and state
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      login,
      register,
      logout,
      isAuthenticated: !!token,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
