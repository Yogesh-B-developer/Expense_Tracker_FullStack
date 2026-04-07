import React, { useState } from 'react';

const CATEGORIES = [
  'ALL', 'FOOD', 'TRANSPORT', 'ENTERTAINMENT', 'SHOPPING',
  'HEALTH', 'EDUCATION', 'UTILITIES', 'RENT', 'OTHER',
];

// Filter bar: category dropdown + date range pickers + reset button
const ExpenseFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    category:  'ALL',
    startDate: '',
    endDate:   '',
  });

  const handleChange = (e) => {
    const updated = { ...filters, [e.target.name]: e.target.value };
    setFilters(updated);
    onFilter(updated);
  };

  const handleReset = () => {
    const cleared = { category: 'ALL', startDate: '', endDate: '' };
    setFilters(cleared);
    onFilter(cleared);
  };

  const hasActiveFilters =
    filters.category !== 'ALL' || filters.startDate || filters.endDate;

  return (
    <div className="expense-filter">
      <div className="filter-group">
        <label>Category</label>
        <select name="category" value={filters.category} onChange={handleChange}>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'ALL' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>From Date</label>
        <input
          type="date"
          name="startDate"
          value={filters.startDate}
          onChange={handleChange}
        />
      </div>

      <div className="filter-group">
        <label>To Date</label>
        <input
          type="date"
          name="endDate"
          value={filters.endDate}
          onChange={handleChange}
        />
      </div>

      {hasActiveFilters && (
        <button className="btn btn-secondary btn-sm" onClick={handleReset}>
          ✕ Reset
        </button>
      )}
    </div>
  );
};

export default ExpenseFilter;
