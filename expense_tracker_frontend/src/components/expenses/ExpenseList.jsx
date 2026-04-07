import React, { useState } from 'react';
import ExpenseItem from './ExpenseItem';
import ExpenseFilter from './ExpenseFilter';
import { expenseAPI } from '../../api/axiosConfig';

// Renders the full list with filter bar on top
const ExpenseList = ({ expenses, onEdit, onDelete }) => {
  const [filteredExpenses, setFilteredExpenses] = useState(null);
  const [filterLoading,    setFilterLoading]    = useState(false);
  const [filterError,      setFilterError]      = useState('');

  const handleFilter = async ({ category, startDate, endDate }) => {
    // No filters active → show full list
    if (category === 'ALL' && !startDate && !endDate) {
      setFilteredExpenses(null);
      setFilterError('');
      return;
    }

    setFilterLoading(true);
    setFilterError('');

    try {
      let results = [];

      if (startDate && endDate) {
        // Date range filter (optionally also filter category client-side)
        const res = await expenseAPI.getByDateRange(startDate, endDate);
        results   = res.data.data;
        if (category !== 'ALL') {
          results = results.filter((e) => e.category === category);
        }
      } else if (category !== 'ALL') {
        // Category-only filter
        const res = await expenseAPI.getByCategory(category);
        results   = res.data.data;
      } else {
        results = expenses;
      }

      setFilteredExpenses(results);
    } catch (err) {
      setFilterError('Failed to apply filter.');
      setFilteredExpenses(null);
    } finally {
      setFilterLoading(false);
    }
  };

  const displayExpenses = filteredExpenses !== null ? filteredExpenses : expenses;

  return (
    <div className="expense-list-container">
      {/* Filter Controls */}
      <ExpenseFilter onFilter={handleFilter} />

      {filterError && <div className="alert alert-error">{filterError}</div>}

      {filterLoading && (
        <div className="filter-loading">Applying filter...</div>
      )}

      {/* Count */}
      {!filterLoading && (
        <div className="expense-count">
          {displayExpenses.length === 0
            ? 'No expenses found'
            : `${displayExpenses.length} expense${displayExpenses.length !== 1 ? 's' : ''}`}
        </div>
      )}

      {/* List or Empty State */}
      {!filterLoading && displayExpenses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💸</div>
          <h3>No expenses found</h3>
          <p>
            {filteredExpenses !== null
              ? 'No expenses match your current filters.'
              : 'Click "+ Add Expense" to record your first expense.'}
          </p>
        </div>
      ) : (
        !filterLoading && (
          <div className="expense-list">
            {displayExpenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default ExpenseList;
