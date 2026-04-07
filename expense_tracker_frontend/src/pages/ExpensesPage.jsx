import React, { useState } from 'react';
import ExpenseList from '../components/expenses/ExpenseList';
import ExpenseForm from '../components/expenses/ExpenseForm';
import Modal from '../components/common/Modal';
import Spinner from '../components/common/Spinner';
import useExpenses from '../hooks/useExpenses';

const ExpensesPage = () => {
  const {
    expenses,
    loading,
    error,
    createExpense,
    updateExpense,
    deleteExpense,
  } = useExpenses();

  const [showModal,      setShowModal]      = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [actionError,    setActionError]    = useState('');

  // Open modal for adding a new expense
  const handleAdd = () => {
    setEditingExpense(null);
    setShowModal(true);
  };

  // Open modal pre-filled with expense data for editing
  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowModal(true);
  };

  // Close modal and reset state
  const handleClose = () => {
    setShowModal(false);
    setEditingExpense(null);
    setActionError('');
  };

  // Called by ExpenseForm on submit (create or update)
  const handleSubmit = async (data) => {
    if (editingExpense) {
      await updateExpense(editingExpense.id, data);
    } else {
      await createExpense(data);
    }
    handleClose();
  };

  // Delete with confirmation
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await deleteExpense(id);
      } catch (err) {
        setActionError('Failed to delete expense. Please try again.');
      }
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">📋 My Expenses</h1>
        <button className="btn btn-primary" onClick={handleAdd}>
          + Add Expense
        </button>
      </div>

      {/* Global error from fetch */}
      {error && <div className="alert alert-error">{error}</div>}

      {/* Action error (e.g. delete failed) */}
      {actionError && <div className="alert alert-error">{actionError}</div>}

      {/* Expense List with Filters */}
      <ExpenseList
        expenses={expenses}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={showModal}
        title={editingExpense ? 'Edit Expense' : 'Add New Expense'}
        onClose={handleClose}
      >
        <ExpenseForm
          onSubmit={handleSubmit}
          initialData={editingExpense}
          onCancel={handleClose}
        />
      </Modal>
    </div>
  );
};

export default ExpensesPage;
