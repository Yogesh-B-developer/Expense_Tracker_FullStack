import { useState, useEffect, useCallback } from 'react';
import { expenseAPI } from '../api/axiosConfig';

// Custom hook: manages all expense state and API calls
const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [summary,  setSummary]  = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);

  // Fetch all expenses AND summary in parallel
  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [expRes, sumRes] = await Promise.all([
        expenseAPI.getAll(),
        expenseAPI.getSummary(),
      ]);
      setExpenses(expRes.data.data);
      setSummary(sumRes.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch expenses');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  // Create expense then refresh list
  const createExpense = async (data) => {
    const res = await expenseAPI.create(data);
    await fetchExpenses();
    return res.data.data;
  };

  // Update expense then refresh list
  const updateExpense = async (id, data) => {
    const res = await expenseAPI.update(id, data);
    await fetchExpenses();
    return res.data.data;
  };

  // Delete expense then refresh list
  const deleteExpense = async (id) => {
    await expenseAPI.delete(id);
    await fetchExpenses();
  };

  return {
    expenses,
    summary,
    loading,
    error,
    fetchExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
  };
};

export default useExpenses;
