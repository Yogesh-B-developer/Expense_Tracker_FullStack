import React, { useState, useEffect } from 'react';

const CATEGORIES = [
  'FOOD', 'TRANSPORT', 'ENTERTAINMENT', 'SHOPPING',
  'HEALTH', 'EDUCATION', 'UTILITIES', 'RENT', 'OTHER',
];

const CATEGORY_LABELS = {
  FOOD:          '🍕 Food',
  TRANSPORT:     '🚗 Transport',
  ENTERTAINMENT: '🎬 Entertainment',
  SHOPPING:      '🛍️ Shopping',
  HEALTH:        '💊 Health',
  EDUCATION:     '📚 Education',
  UTILITIES:     '💡 Utilities',
  RENT:          '🏠 Rent',
  OTHER:         '📌 Other',
};

// Used for both creating and editing an expense.
// initialData = null  → create mode
// initialData = {...} → edit mode (form pre-filled)
const ExpenseForm = ({ onSubmit, initialData = null, onCancel }) => {
  const [formData, setFormData] = useState({
    title:       '',
    description: '',
    amount:      '',
    category:    'FOOD',
    date:        new Date().toISOString().split('T')[0],
  });
  const [errors,   setErrors]   = useState({});
  const [apiError, setApiError] = useState('');
  const [loading,  setLoading]  = useState(false);

  // Pre-fill form when in edit mode
  useEffect(() => {
    if (initialData) {
      setFormData({
        title:       initialData.title       || '',
        description: initialData.description || '',
        amount:      initialData.amount?.toString() || '',
        category:    initialData.category    || 'FOOD',
        date:        initialData.date        || new Date().toISOString().split('T')[0],
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setApiError('');
  };

  const validate = () => {
    const errs = {};
    if (!formData.title.trim())                                   errs.title    = 'Title is required';
    if (!formData.amount)                                         errs.amount   = 'Amount is required';
    else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0)
                                                                  errs.amount   = 'Enter a valid amount > 0';
    if (!formData.category)                                       errs.category = 'Category is required';
    if (!formData.date)                                           errs.date     = 'Date is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      await onSubmit({
        title:       formData.title.trim(),
        description: formData.description.trim(),
        amount:      parseFloat(formData.amount),
        category:    formData.category,
        date:        formData.date,
      });
    } catch (err) {
      setApiError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      {apiError && <div className="alert alert-error">{apiError}</div>}

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text" id="title" name="title"
            value={formData.title} onChange={handleChange}
            placeholder="e.g. Lunch at restaurant"
            maxLength={255}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount (₹) *</label>
          <input
            type="number" id="amount" name="amount"
            value={formData.amount} onChange={handleChange}
            placeholder="0.00" step="0.01" min="0.01"
          />
          {errors.amount && <span className="field-error">{errors.amount}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category" name="category"
            value={formData.category} onChange={handleChange}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
            ))}
          </select>
          {errors.category && <span className="field-error">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="date">Date *</label>
          <input
            type="date" id="date" name="date"
            value={formData.date} onChange={handleChange}
          />
          {errors.date && <span className="field-error">{errors.date}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description" name="description"
          value={formData.description} onChange={handleChange}
          placeholder="Optional: add more details about this expense"
          rows={3} maxLength={500}
        />
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button" className="btn btn-secondary"
            onClick={onCancel} disabled={loading}
          >
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update Expense' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;
