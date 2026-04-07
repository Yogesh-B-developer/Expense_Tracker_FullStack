import React from 'react';
import SummaryCards from './SummaryCards';
import CategoryChart from './CategoryChart';

// Dashboard component assembles SummaryCards + CategoryChart + Recent Expenses
const Dashboard = ({ expenses, summary }) => {
  const recent = expenses.slice(0, 5);

  return (
    <div>
      {/* Summary Stats Cards */}
      <SummaryCards summary={summary} />

      {/* Chart + Recent Expenses Grid */}
      <div className="dashboard-grid">
        {/* Left: Donut Chart */}
        <CategoryChart categoryBreakdown={summary?.categoryBreakdown} />

        {/* Right: Recent Expenses */}
        <div className="recent-expenses-card">
          <h3>Recent Expenses</h3>
          {recent.length === 0 ? (
            <p className="empty-msg">No expenses yet. Add your first one!</p>
          ) : (
            <ul className="recent-list">
              {recent.map((exp) => (
                <li key={exp.id} className="recent-item">
                  <div className="recent-item-left">
                    <span className="recent-title">{exp.title}</span>
                    <span className="recent-category">{exp.category}</span>
                  </div>
                  <span className="recent-amount">
                    ₹{parseFloat(exp.amount).toLocaleString('en-IN', {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
