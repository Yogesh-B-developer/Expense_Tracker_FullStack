import React from 'react';

const SummaryCards = ({ summary }) => {
  if (!summary) return null;

  const fmt = (val) =>
    parseFloat(val || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const cards = [
    {
      label: 'Total Spent',
      value: `₹${fmt(summary.totalExpenses)}`,
      icon: '💰',
      color: '#6366f1',
      bg: '#eef2ff',
    },
    {
      label: 'This Month',
      value: `₹${fmt(summary.currentMonthTotal)}`,
      icon: '📅',
      color: '#10b981',
      bg: '#ecfdf5',
    },
    {
      label: 'Total Entries',
      value: summary.totalCount,
      icon: '📋',
      color: '#f59e0b',
      bg: '#fffbeb',
    },
    {
      label: 'Categories Used',
      value: Object.keys(summary.categoryBreakdown || {}).length,
      icon: '🏷️',
      color: '#ef4444',
      bg: '#fef2f2',
    },
  ];

  return (
    <div className="summary-cards">
      {cards.map((card) => (
        <div
          key={card.label}
          className="summary-card"
          style={{ borderTop: `4px solid ${card.color}` }}
        >
          <div
            className="card-icon-wrap"
            style={{ background: card.bg, color: card.color }}
          >
            {card.icon}
          </div>
          <div className="card-content">
            <span className="card-label">{card.label}</span>
            <span className="card-value" style={{ color: card.color }}>
              {card.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
