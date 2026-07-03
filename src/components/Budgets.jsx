import React, { useState, useMemo } from 'react';
import { 
  PieChart, 
  Plus, 
  Edit3, 
  AlertTriangle, 
  Info,
  IndianRupee,
  X
} from 'lucide-react';

function Budgets({ transactions, budgets, setBudgets }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formCategoryName, setFormCategoryName] = useState('');
  const [formLimit, setFormLimit] = useState('');
  
  // Format Currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(val);
  };

  // Group expenses by category
  const expenseByCategory = useMemo(() => {
    const map = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        map[t.category] = (map[t.category] || 0) + parseFloat(t.amount);
      });
    return map;
  }, [transactions]);

  // Merge budget definitions with spent amounts
  const budgetList = useMemo(() => {
    return budgets.map(b => {
      const spent = expenseByCategory[b.category] || 0;
      const ratio = b.limit > 0 ? (spent / b.limit) * 100 : 0;
      return {
        ...b,
        spent,
        ratio: Math.min(ratio, 100),
        rawRatio: ratio
      };
    });
  }, [budgets, expenseByCategory]);

  // Open Modal for Edit
  const openEditModal = (b) => {
    setEditingCategory(b);
    setFormCategoryName(b.category);
    setFormLimit(b.limit.toString());
    setIsModalOpen(true);
  };

  // Open Modal for Add
  const openAddModal = () => {
    setEditingCategory(null);
    setFormCategoryName('');
    setFormLimit('');
    setIsModalOpen(true);
  };

  // Close Modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  // Save budget changes
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formCategoryName.trim() || !formLimit || parseFloat(formLimit) <= 0) {
      alert('Please enter a valid category name and limit.');
      return;
    }

    const limitVal = parseFloat(formLimit);
    const catName = formCategoryName.trim();

    if (editingCategory) {
      // Edit existing limit
      setBudgets(prev => prev.map(b => 
        b.category === editingCategory.category 
          ? { ...b, limit: limitVal } 
          : b
      ));
    } else {
      // Check if category already exists
      const exists = budgets.some(b => b.category.toLowerCase() === catName.toLowerCase());
      if (exists) {
        alert('This budget category already exists!');
        return;
      }

      // Add new category
      const randomColorHue = Math.floor(Math.random() * 360);
      const newBudget = {
        category: catName,
        limit: limitVal,
        color: `hsl(${randomColorHue}, 75%, 60%)`
      };
      setBudgets(prev => [...prev, newBudget]);
    }

    closeModal();
  };

  // Delete Category Budget
  const handleDeleteCategory = (categoryName) => {
    if (window.confirm(`Are you sure you want to delete the ${categoryName} budget category?`)) {
      setBudgets(prev => prev.filter(b => b.category !== categoryName));
    }
  };

  return (
    <div className="tab-content">
      <header className="content-header">
        <div className="header-title-area">
          <h1>Budget Planner</h1>
          <p>Allocate financial limits per category to prevent overspending.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={openAddModal}>
            <Plus size={18} /> New Category Limit
          </button>
        </div>
      </header>

      {/* Info card */}
      <div 
        className="card" 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '1rem', 
          marginBottom: '1.5rem', 
          backgroundColor: 'rgba(99, 102, 241, 0.05)',
          borderColor: 'rgba(99, 102, 241, 0.15)'
        }}
      >
        <Info size={24} color="var(--primary)" style={{ flexShrink: 0 }} />
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Setting category budgets helps keep track of your spending behaviors. When your spending in a category reaches <strong>80%</strong> of your limit, it will show a warning. At <strong>100%</strong> or more, it flags red alert status.
        </div>
      </div>

      {/* Grid of Budgets */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '1.5rem'
      }}>
        {budgetList.map((b, idx) => {
          const isWarning = b.rawRatio >= 80 && b.rawRatio < 100;
          const isDanger = b.rawRatio >= 100;
          
          return (
            <div 
              key={idx} 
              className="card" 
              style={{
                borderColor: isDanger 
                  ? 'rgba(244, 63, 94, 0.4)' 
                  : isWarning 
                    ? 'rgba(245, 158, 11, 0.4)' 
                    : 'var(--card-border)',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="category-dot" style={{ backgroundColor: b.color, width: '12px', height: '12px' }}></span>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{b.category}</h3>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    onClick={() => openEditModal(b)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--text-secondary)'
                    }}
                    title="Edit Limit"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button 
                    onClick={() => handleDeleteCategory(b.category)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--expense)'
                    }}
                    title="Delete Category"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              {/* Limit Details */}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Spent so far</span>
                <span style={{ fontWeight: 700, color: isDanger ? 'var(--expense)' : 'var(--text-primary)' }}>
                  {formatCurrency(b.spent)} / {formatCurrency(b.limit)}
                </span>
              </div>

              {/* Progress fill */}
              <div className="progress-track" style={{ height: '12px', marginBottom: '0.75rem' }}>
                <div 
                  className="progress-fill" 
                  style={{ 
                    width: `${b.ratio}%`, 
                    backgroundColor: isDanger 
                      ? 'var(--expense)' 
                      : isWarning 
                        ? 'var(--warning)' 
                        : b.color 
                  }}
                ></div>
              </div>

              {/* Warnings display */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {b.limit - b.spent > 0 ? (
                    `${formatCurrency(b.limit - b.spent)} remaining`
                  ) : (
                    `${formatCurrency(Math.abs(b.limit - b.spent))} over budget`
                  )}
                </span>
                <span 
                  style={{ 
                    fontWeight: 700, 
                    color: isDanger 
                      ? 'var(--expense)' 
                      : isWarning 
                        ? 'var(--warning)' 
                        : 'var(--income)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  {(isDanger || isWarning) && <AlertTriangle size={12} />}
                  {Math.round(b.rawRatio)}% used
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add/Edit Budget Category Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="card modal-content">
            <div className="modal-header">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {editingCategory ? `Adjust ${editingCategory.category} Limit` : 'Create Budget Category'}
              </h2>
              <button className="modal-close-btn" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="form-container">
              {/* Category Name */}
              <div className="form-group">
                <label className="form-label">Category Name *</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Travel, Electronics" 
                  value={formCategoryName}
                  onChange={(e) => setFormCategoryName(e.target.value)}
                  disabled={!!editingCategory} // Cannot change name of existing category, only limit
                  required
                />
              </div>

              {/* Limit */}
              <div className="form-group">
                <label className="form-label">Limit Target Amount (₹) *</label>
                <input 
                  type="number" 
                  min="1"
                  className="form-input" 
                  placeholder="0.00" 
                  value={formLimit}
                  onChange={(e) => setFormLimit(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={closeModal} style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  {editingCategory ? 'Update Limit' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Budgets;
