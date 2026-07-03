import React, { useState, useMemo } from 'react';
import { 
  Target, 
  Plus, 
  Trash2, 
  X, 
  Calendar, 
  IndianRupee, 
  Sparkles,
  Trophy,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';

function Goals({ goals, setGoals, currentBalance }) {
  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [depositType, setDepositType] = useState('deposit'); // 'deposit' | 'withdraw'
  
  // Form States - New Goal
  const [goalTitle, setGoalTitle] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalDeadline, setGoalDeadline] = useState('');
  const [goalCategory, setGoalCategory] = useState('Savings');

  // Form States - Deposit/Withdraw
  const [transactionAmount, setTransactionAmount] = useState('');

  // Format Currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(val);
  };

  // Helper for remaining days
  const getDaysRemaining = (deadlineDate) => {
    const today = new Date();
    today.setHours(0,0,0,0);
    const deadline = new Date(deadlineDate);
    deadline.setHours(0,0,0,0);
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Handle open deposit modal
  const openDepositModal = (goal, type) => {
    setSelectedGoal(goal);
    setDepositType(type);
    setTransactionAmount('');
    setIsDepositModalOpen(true);
  };

  // Submit deposit/withdraw
  const handleDepositSubmit = (e) => {
    e.preventDefault();
    if (!transactionAmount || parseFloat(transactionAmount) <= 0) {
      alert('Please enter a valid amount.');
      return;
    }

    const amount = parseFloat(transactionAmount);

    setGoals(prev => prev.map(g => {
      if (g.id === selectedGoal.id) {
        let newAmount = g.currentAmount;
        if (depositType === 'deposit') {
          newAmount = Math.min(g.currentAmount + amount, g.targetAmount);
        } else {
          newAmount = Math.max(g.currentAmount - amount, 0);
        }
        return {
          ...g,
          currentAmount: newAmount
        };
      }
      return g;
    }));

    setIsDepositModalOpen(false);
    setSelectedGoal(null);
  };

  // Submit new goal
  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!goalTitle.trim() || !goalTarget || parseFloat(goalTarget) <= 0 || !goalDeadline) {
      alert('Please fill out all required fields with valid inputs.');
      return;
    }

    const targetVal = parseFloat(goalTarget);
    const randomColorHue = Math.floor(Math.random() * 360);

    const newGoal = {
      id: `g-${Date.now()}`,
      title: goalTitle.trim(),
      targetAmount: targetVal,
      currentAmount: 0,
      deadline: goalDeadline,
      category: goalCategory,
      color: `hsl(${randomColorHue}, 75%, 60%)`
    };

    setGoals(prev => [...prev, newGoal]);
    
    // Reset form & close
    setGoalTitle('');
    setGoalTarget('');
    setGoalDeadline('');
    setGoalCategory('Savings');
    setIsAddModalOpen(false);
  };

  // Delete goal
  const handleDeleteGoal = (id, title) => {
    if (window.confirm(`Are you sure you want to delete the goal "${title}"?`)) {
      setGoals(prev => prev.filter(g => g.id !== id));
    }
  };

  return (
    <div className="tab-content">
      <header className="content-header">
        <div className="header-title-area">
          <h1>Savings Goals</h1>
          <p>Plan ahead by creating and funding savings milestones.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
            <Plus size={18} /> New Goal Target
          </button>
        </div>
      </header>

      {/* Grid display of Goals */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '1.5rem'
      }}>
        {goals.map((goal) => {
          const percent = goal.targetAmount > 0 
            ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) 
            : 0;
          const isCompleted = goal.currentAmount >= goal.targetAmount;
          const daysLeft = getDaysRemaining(goal.deadline);

          return (
            <div 
              key={goal.id} 
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderColor: isCompleted ? 'var(--income)' : 'var(--card-border)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {isCompleted && (
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  backgroundColor: 'var(--income-glow)',
                  color: 'var(--income)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}>
                  <Trophy size={12} /> Completed
                </div>
              )}

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span className="category-dot" style={{ backgroundColor: goal.color || 'var(--primary)' }}></span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                    {goal.category}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.25rem', paddingRight: isCompleted ? '80px' : '0px' }}>
                  {goal.title}
                </h3>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  <Calendar size={12} />
                  <span>Target: {new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  <span style={{ color: 'var(--text-muted)' }}>•</span>
                  <span style={{ 
                    color: daysLeft <= 0 ? 'var(--expense)' : daysLeft <= 30 ? 'var(--warning)' : 'var(--text-secondary)',
                    fontWeight: daysLeft <= 30 ? 600 : 400
                  }}>
                    {daysLeft > 0 ? `${daysLeft} days left` : daysLeft === 0 ? 'Deadline today!' : 'Overdue'}
                  </span>
                </div>

                {/* Progress bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: 600 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Saved</span>
                  <span>{formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}</span>
                </div>

                <div className="goal-progress-bar" style={{ height: '10px', marginBottom: '1.5rem' }}>
                  <div 
                    className="goal-progress-fill" 
                    style={{ 
                      width: `${percent}%`, 
                      backgroundColor: goal.color || 'var(--primary)',
                      height: '100%'
                    }}
                  ></div>
                </div>
              </div>

              {/* Goal Action Buttons */}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => openDepositModal(goal, 'withdraw')}
                  style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem' }}
                  disabled={goal.currentAmount <= 0}
                >
                  <ArrowDownLeft size={16} /> Withdraw
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={() => openDepositModal(goal, 'deposit')}
                  style={{ 
                    flex: 1, 
                    padding: '0.5rem', 
                    fontSize: '0.85rem',
                    background: isCompleted ? 'var(--border-color)' : undefined,
                    color: isCompleted ? 'var(--text-primary)' : undefined,
                    boxShadow: isCompleted ? 'none' : undefined
                  }}
                  disabled={isCompleted}
                >
                  <ArrowUpRight size={16} /> Fund Goal
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => handleDeleteGoal(goal.id, goal.title)}
                  style={{ padding: '0.5rem', color: 'var(--expense)', backgroundColor: 'var(--expense-glow)' }}
                  title="Delete Goal"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
        
        {goals.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            No savings goals defined. Plan your future by setting a target!
          </div>
        )}
      </div>

      {/* New Goal Modal */}
      {isAddModalOpen && (
        <div className="modal-overlay">
          <div className="card modal-content">
            <div className="modal-header">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Create Saving Goal</h2>
              <button className="modal-close-btn" onClick={() => setIsAddModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddGoal} className="form-container">
              {/* Title */}
              <div className="form-group">
                <label className="form-label">Goal Title *</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Europe Vacation, Tesla Deposit" 
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  required
                />
              </div>

              {/* Target & Deadline Row */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Target Amount (₹) *</label>
                  <input 
                    type="number" 
                    min="1"
                    className="form-input" 
                    placeholder="0.00" 
                    value={goalTarget}
                    onChange={(e) => setGoalTarget(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Deadline Date *</label>
                  <input 
                    type="date" 
                    className="form-input" 
                    value={goalDeadline}
                    onChange={(e) => setGoalDeadline(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div className="form-group">
                <label className="form-label">Category</label>
                <select 
                  className="form-input" 
                  value={goalCategory}
                  onChange={(e) => setGoalCategory(e.target.value)}
                >
                  <option value="Savings">Savings</option>
                  <option value="Travel">Travel</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Vehicles">Vehicles</option>
                  <option value="Property">Property</option>
                  <option value="Education">Education</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsAddModalOpen(false)} style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Create Target
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Deposit/Withdraw Modal */}
      {isDepositModalOpen && selectedGoal && (
        <div className="modal-overlay">
          <div className="card modal-content" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {depositType === 'deposit' ? 'Contribute to Goal' : 'Withdraw from Goal'}
              </h2>
              <button className="modal-close-btn" onClick={() => setIsDepositModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Goal: <strong>{selectedGoal.title}</strong><br/>
              Currently Saved: <strong>{formatCurrency(selectedGoal.currentAmount)} / {formatCurrency(selectedGoal.targetAmount)}</strong>
            </p>

            <form onSubmit={handleDepositSubmit} className="form-container">
              <div className="form-group">
                <label className="form-label">Amount (₹) *</label>
                <input 
                  type="number" 
                  step="0.01"
                  min="0.01"
                  className="form-input" 
                  placeholder="0.00" 
                  value={transactionAmount}
                  onChange={(e) => setTransactionAmount(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsDepositModalOpen(false)} style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Goals;
