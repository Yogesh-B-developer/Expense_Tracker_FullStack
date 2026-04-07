import React from 'react';
import Dashboard from '../components/dashboard/Dashboard';
import Spinner from '../components/common/Spinner';
import useExpenses from '../hooks/useExpenses';

const DashboardPage = () => {
  const { expenses, summary, loading, error } = useExpenses();

  if (loading) return <Spinner />;

  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">📊 Dashboard</h1>
      </div>
      <Dashboard expenses={expenses} summary={summary} />
    </div>
  );
};

export default DashboardPage;
