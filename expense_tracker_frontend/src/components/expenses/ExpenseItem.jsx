import React from 'react';

const CATEGORY_ICONS = {
  FOOD:          '🍕',
  TRANSPORT:     '🚗',
  ENTERTAINMENT: '🎬',
  SHOPPING:      '🛍️',
  HEALTH:        '💊',
  EDUCATION:     '📚',
  UTILITIES:     '💡',
  RENT:          '🏠',
  OTHER:         '📌',
};

const CATEGORY_COLORS = {
  FOOD:          '#f97316',
  TRANSPORT:     '#3b82f6',
  ENTERTAINMENT: '#8b5cf6',
  SHOPPING:      '#ec4899',
  HEALTH:        '#10b981',
  EDUCATION:     '#06b6d4',
  UTILITIES:     '#f59e0b',
  RENT:          '#6366f1',
  OTHER:         '#6b7280',
};

// Renders a single expense row
const ExpenseItem = ({ expense, onEdit, onDelete }) => {
  const icon  = CATEGORY_ICONS[expense.category]  || '📌';
  const color = CATEGORY_COLORS[expense.category] || '#6b7280';

  const formattedAmount = parseFloat(expense.amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const formattedDate = new Date(expense.date).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

  return (
    <div className="expense-item">
      {/* Category Icon */}
      <div
        className="expense-category-icon"
        style={{ backgroundColor: color + '20', color }}
      >
        {icon}
      </div>

      {/* Details */}
      <div className="expense-details">
        <h4 className="expense-title">{expense.title}</h4>
        {expense.description && (
          <p className="expense-description">{expense.description}</p>
        )}
        <div className="expense-meta">
          <span
            className="category-badge"
            style={{ backgroundColor: color + '20', color }}
          >
            {expense.category}
          </span>
          <span className="expense-date">📅 {formattedDate}</span>
        </div>
      </div>

      {/* Amount */}
      <div className="expense-amount">₹{formattedAmount}</div>

      {/* Action Buttons */}
      <div className="expense-actions">
        <button
          className="btn btn-icon btn-edit"
          onClick={() => onEdit(expense)}
          title="Edit"
        >
          ✏️
        </button>
        <button
          className="btn btn-icon btn-delete"
          onClick={() => onDelete(expense.id)}
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
