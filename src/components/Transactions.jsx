import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  X, 
  Filter, 
  Calendar, 
  IndianRupee, 
  Tag, 
  Layers 
} from 'lucide-react';

function Transactions({ transactions, setTransactions, budgets }) {
  // Filter and Sort states
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Form States
  const [formType, setFormType] = useState('expense');
  const [formDesc, setFormDesc] = useState('');
  const [formAmount, setFormAmount] = useState('');
  const [formDate, setFormDate] = useState(new Date().toISOString().split('T')[0]);
  const [formCategory, setFormCategory] = useState('');
  const [formNotes, setFormNotes] = useState('');

  // Standard default categories in case budgets are empty or user has a stale session
  const defaultExpenseCategories = [
    'Food & Dining',
    'Shopping',
    'Housing & Rent',
    'Transportation',
    'Utilities',
    'Entertainment',
    'Health & Fitness',
    'Education',
    'Travel',
    'Investments',
    'Miscellaneous'
  ];

  // Categories list based on transaction type
  const expenseCategories = useMemo(() => {
    const uniqueCats = new Set([...defaultExpenseCategories, ...budgets.map(b => b.category)]);
    return Array.from(uniqueCats);
  }, [budgets]);
  
  const incomeCategories = ['Salary', 'Freelance', 'Investments', 'Gifts', 'Refunds', 'Other'];

  // Handle switching form type
  const handleTypeChange = (type) => {
    setFormType(type);
    setFormCategory(type === 'expense' ? expenseCategories[0] : incomeCategories[0]);
  };

  // Open Modal for Add
  const openAddModal = () => {
    setEditingTransaction(null);
    setFormType('expense');
    setFormDesc('');
    setFormAmount('');
    setFormDate(new Date().toISOString().split('T')[0]);
    setFormCategory(expenseCategories[0]);
    setFormNotes('');
    setIsModalOpen(true);
  };

  // Open Modal for Edit
  const openEditModal = (t) => {
    setEditingTransaction(t);
    setFormType(t.type);
    setFormDesc(t.description);
    setFormAmount(t.amount.toString());
    setFormDate(t.date);
    setFormCategory(t.category);
    setFormNotes(t.notes || '');
    setIsModalOpen(true);
  };

  // Close Modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formDesc.trim() || !formAmount || parseFloat(formAmount) <= 0 || !formDate || !formCategory) {
      alert('Please fill all required fields with valid values.');
      return;
    }

    const transactionData = {
      id: editingTransaction ? editingTransaction.id : `t-${Date.now()}`,
      description: formDesc.trim(),
      amount: parseFloat(formAmount),
      date: formDate,
      category: formCategory,
      type: formType,
      notes: formNotes.trim()
    };

    if (editingTransaction) {
      // Edit mode
      setTransactions(prev => prev.map(t => t.id === editingTransaction.id ? transactionData : t));
    } else {
      // Add mode
      setTransactions(prev => [transactionData, ...prev]);
    }

    closeModal();
  };

  // Delete Handler
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  // Format Currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(val);
  };

  // Filter and Sort calculation
  const processedTransactions = useMemo(() => {
    let result = [...transactions];

    // Search term
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();
      result = result.filter(t => 
        t.description.toLowerCase().includes(search) || 
        (t.notes && t.notes.toLowerCase().includes(search))
      );
    }

    // Type filter
    if (typeFilter !== 'all') {
      result = result.filter(t => t.type === typeFilter);
    }

    // Category filter
    if (categoryFilter !== 'all') {
      result = result.filter(t => t.category === categoryFilter);
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.date) - new Date(a.date);
      }
      if (sortBy === 'date-asc') {
        return new Date(a.date) - new Date(b.date);
      }
      if (sortBy === 'amount-desc') {
        return b.amount - a.amount;
      }
      if (sortBy === 'amount-asc') {
        return a.amount - b.amount;
      }
      return 0;
    });

    return result;
  }, [transactions, searchTerm, typeFilter, categoryFilter, sortBy]);

  // Unique categories for filtering
  const allCategories = useMemo(() => {
    const set = new Set();
    transactions.forEach(t => set.add(t.category));
    return Array.from(set);
  }, [transactions]);

  return (
    <div className="tab-content">
      <header className="content-header">
        <div className="header-title-area">
          <h1>Transaction History</h1>
          <p>Search, filter, and manage your incomes and expenditures.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={openAddModal}>
            <Plus size={18} /> Add Transaction
          </button>
        </div>
      </header>

      {/* Filter and Search Bar */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div className="filter-bar">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search descriptions or notes..." 
              className="form-input search-input" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filters-group">
            {/* Filter by Type */}
            <select 
              className="form-input" 
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setCategoryFilter('all'); // Reset category filter on type change
              }}
              style={{ minWidth: '120px' }}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            {/* Filter by Category */}
            <select 
              className="form-input" 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ minWidth: '140px' }}
            >
              <option value="all">All Categories</option>
              {allCategories.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>

            {/* Sorting */}
            <select 
              className="form-input" 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ minWidth: '140px' }}
            >
              <option value="date-desc">Newest Date</option>
              <option value="date-asc">Oldest Date</option>
              <option value="amount-desc">Amount: High-Low</option>
              <option value="amount-asc">Amount: Low-High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions list */}
      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div className="transactions-table-wrapper">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {processedTransactions.map((t) => (
                <tr key={t.id}>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    {new Date(t.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 600 }}>{t.description}</span>
                      {t.notes && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          {t.notes}
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem' }}>
                      <Tag size={12} color="var(--text-muted)" />
                      {t.category}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${t.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                      {t.type}
                    </span>
                  </td>
                  <td>
                    <span className={t.type === 'income' ? 'text-income' : 'text-expense'} style={{ fontWeight: 700 }}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                      <button 
                        onClick={() => openEditModal(t)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: 'var(--text-secondary)'
                        }}
                        title="Edit Transaction"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(t.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: 'var(--expense)'
                        }}
                        title="Delete Transaction"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {processedTransactions.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    No transactions matching filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Modal (Add/Edit) */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="card modal-content">
            <div className="modal-header">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
              </h2>
              <button className="modal-close-btn" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="form-container">
              {/* Type Switcher */}
              <div className="form-group">
                <span className="form-label">Transaction Type</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className={`btn ${formType === 'expense' ? 'btn-expense' : 'btn-secondary'}`}
                    onClick={() => handleTypeChange('expense')}
                    style={{ flex: 1 }}
                  >
                    Expense
                  </button>
                  <button
                    type="button"
                    className={`btn ${formType === 'income' ? 'btn-income' : 'btn-secondary'}`}
                    onClick={() => handleTypeChange('income')}
                    style={{ flex: 1 }}
                  >
                    Income
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="form-group">
                <label className="form-label">Description *</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Weekly Groceries" 
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  required
                />
              </div>

              {/* Amount & Date Row */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Amount (₹) *</label>
                  <input 
                    type="number" 
                    step="0.01"
                    min="0.01"
                    className="form-input" 
                    placeholder="0.00" 
                    value={formAmount}
                    onChange={(e) => setFormAmount(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Date *</label>
                  <input 
                    type="date" 
                    className="form-input" 
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div className="form-group">
                <label className="form-label">Category *</label>
                <select 
                  className="form-input" 
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  required
                >
                  {formType === 'expense' ? (
                    expenseCategories.map((cat, idx) => (
                      <option key={idx} value={cat}>{cat}</option>
                    ))
                  ) : (
                    incomeCategories.map((cat, idx) => (
                      <option key={idx} value={cat}>{cat}</option>
                    ))
                  )}
                </select>
              </div>

              {/* Notes */}
              <div className="form-group">
                <label className="form-label">Notes (Optional)</label>
                <textarea 
                  className="form-input" 
                  placeholder="Add additional remarks..." 
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  rows="2"
                  style={{ resize: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={closeModal} style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  {editingTransaction ? 'Save Changes' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Transactions;
