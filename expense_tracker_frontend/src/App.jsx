import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute   from './components/layout/PrivateRoute';
import Navbar         from './components/layout/Navbar';
import LoginPage      from './pages/LoginPage';
import RegisterPage   from './pages/RegisterPage';
import DashboardPage  from './pages/DashboardPage';
import ExpensesPage   from './pages/ExpensesPage';
import './App.css';

// Layout wrapper: Navbar on top, page content below
const Layout = ({ children }) => (
  <>
    <Navbar />
    <main className="main-content">{children}</main>
  </>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes — require valid JWT */}
          <Route element={<PrivateRoute />}>
            <Route
              path="/dashboard"
              element={<Layout><DashboardPage /></Layout>}
            />
            <Route
              path="/expenses"
              element={<Layout><ExpensesPage /></Layout>}
            />
          </Route>

          {/* Default redirect */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
