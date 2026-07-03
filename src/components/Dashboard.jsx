import React, { useMemo } from 'react';
import { 
  IndianRupee, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Calendar,
  ChevronRight,
  Sparkles,
  PieChart,
  Target
} from 'lucide-react';

function Dashboard({ 
  transactions, 
  budgets, 
  goals,
  currentBalance, 
  totalIncome, 
  totalExpense, 
  setActiveTab 
}) {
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
    const categoriesMap = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const cat = t.category || 'Miscellaneous';
        categoriesMap[cat] = (categoriesMap[cat] || 0) + parseFloat(t.amount);
      });
    return categoriesMap;
  }, [transactions]);

  // Combine limits and actual spending
  const budgetStatus = useMemo(() => {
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

  // Generate budget warnings
  const budgetAlerts = useMemo(() => {
    return budgetStatus.filter(b => b.rawRatio >= 80);
  }, [budgetStatus]);

  // Calculate SVG Pie/Donut Chart parameters
  const donutData = useMemo(() => {
    const items = Object.entries(expenseByCategory).map(([category, spent]) => {
      const budget = budgets.find(b => b.category === category);
      return {
        name: category,
        value: spent,
        color: budget ? budget.color : 'var(--color-misc)'
      };
    }).sort((a, b) => b.value - a.value);

    const total = items.reduce((sum, item) => sum + item.value, 0);

    let accumulatedPercentage = 0;
    return items.map(item => {
      const percentage = total > 0 ? (item.value / total) * 100 : 0;
      const startAngle = (accumulatedPercentage * 360) / 100;
      accumulatedPercentage += percentage;
      const endAngle = (accumulatedPercentage * 360) / 100;
      
      return {
        ...item,
        percentage,
        startAngle,
        endAngle
      };
    });
  }, [expenseByCategory, budgets]);

  // Helper to describe SVG arc path for Donut Chart
  const getCoordinatesForPercent = (percent) => {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  // Render SVG Ring Segments
  const renderDonutChart = () => {
    if (donutData.length === 0) {
      return (
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center' }}>
          No expense transactions recorded yet.<br/>Add expenses to view breakdown.
        </div>
      );
    }

    let cumulativePercent = 0;
    const strokeWidth = 14;
    const radius = 50;
    const circumference = 2 * Math.PI * radius;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', width: '100%' }}>
        <div style={{ position: 'relative', width: '180px', height: '180px' }}>
          <svg viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
            {donutData.map((item, idx) => {
              const percent = item.percentage / 100;
              const strokeLength = percent * circumference;
              const strokeOffset = circumference - (cumulativePercent * circumference);
              cumulativePercent += percent;

              return (
                <circle
                  key={idx}
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="transparent"
                  stroke={item.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${strokeLength} ${circumference}`}
                  strokeDashoffset={strokeOffset}
                  style={{
                    transition: 'stroke-dasharray 0.5s ease-out, stroke-dashoffset 0.5s ease-out',
                    transformOrigin: '50% 50%'
                  }}
                />
              );
            })}
          </svg>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Total Spent</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{formatCurrency(totalExpense)}</div>
          </div>
        </div>

        {/* Legend */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '0.75rem 1rem',
          width: '100%',
          fontSize: '0.85rem'
        }}>
          {donutData.slice(0, 6).map((item, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="category-dot" style={{ backgroundColor: item.color, flexShrink: 0 }}></span>
              <span style={{ 
                whiteSpace: 'nowrap', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                fontWeight: 500,
                color: 'var(--text-secondary)' 
              }}>
                {item.name}
              </span>
              <span style={{ marginLeft: 'auto', fontWeight: 700 }}>
                {Math.round(item.percentage)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Get greeting based on current local time
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="tab-content">
      {/* Header */}
      <header className="content-header">
        <div className="header-title-area">
          <h1>{greeting()}, Financial Explorer</h1>
          <p>Here is your current financial dashboard overview.</p>
        </div>
        <div className="header-actions">
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
            <Calendar size={16} />
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </div>
      </header>

      {/* Main Stats Cards Grid */}
      <section className="stats-grid">
        <div className="card stat-card total-balance">
          <div className="stat-info">
            <span className="stat-label">Net Balance</span>
            <span className="stat-value">{formatCurrency(currentBalance)}</span>
          </div>
          <div className="stat-icon-wrapper">
            <IndianRupee size={24} />
          </div>
        </div>

        <div className="card stat-card income">
          <div className="stat-info">
            <span className="stat-label">Total Incomes</span>
            <span className="stat-value">{formatCurrency(totalIncome)}</span>
          </div>
          <div className="stat-icon-wrapper">
            <TrendingUp size={24} />
          </div>
        </div>

        <div className="card stat-card expense">
          <div className="stat-info">
            <span className="stat-label">Total Expenses</span>
            <span className="stat-value">{formatCurrency(totalExpense)}</span>
          </div>
          <div className="stat-icon-wrapper">
            <TrendingDown size={24} />
          </div>
        </div>
      </section>

      {/* Dashboard Analytics Layout */}
      <div className="dashboard-grid">
        {/* Left Column: Visuals & Latest Transactions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* SVG Category breakdown */}
          <div className="card chart-card">
            <div className="chart-header">
              <h2 className="chart-title">Expenses by Category</h2>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <PieChart size={14} /> Category Share
              </span>
            </div>
            <div className="chart-body">
              {renderDonutChart()}
            </div>
          </div>

          {/* Recent Transactions Card */}
          <div className="card" style={{ flexGrow: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Recent Transactions</h2>
              <button 
                onClick={() => setActiveTab('transactions')}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--primary)', 
                  fontWeight: 600, 
                  fontSize: '0.85rem', 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  marginLeft: 'auto'
                }}
              >
                View All <ChevronRight size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {transactions.slice(0, 4).map((t, idx) => (
                <div 
                  key={t.id || idx} 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'between',
                    padding: '0.85rem 1rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(255, 255, 255, 0.01)'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t.description}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {t.category} • {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                    <span className={t.type === 'income' ? 'text-income' : 'text-expense'} style={{ fontSize: '0.95rem' }}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                  </div>
                </div>
              ))}
              {transactions.length === 0 && (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '2rem' }}>
                  No transactions recorded yet.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Budgets & Alerts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Alerts section */}
          {budgetAlerts.length > 0 && (
            <div className="card" style={{ padding: '1.25rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertTriangle size={18} color="var(--warning)" /> Budget Alerts
              </h2>
              <div>
                {budgetAlerts.map((alert, idx) => {
                  const isExceeded = alert.spent >= alert.limit;
                  return (
                    <div 
                      key={idx} 
                      className={`alert-banner ${isExceeded ? 'danger' : 'warning'}`}
                    >
                      <div className="alert-content">
                        <div className="alert-title">
                          {isExceeded ? 'Limit Exceeded!' : 'Approaching Limit'}
                        </div>
                        <div className="alert-desc">
                          You have used <strong>{Math.round((alert.spent / alert.limit) * 100)}%</strong> of your {alert.category} budget limit ({formatCurrency(alert.spent)} / {formatCurrency(alert.limit)}).
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Budgets Tracker Card */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Budgets Overview</h2>
              <button 
                onClick={() => setActiveTab('budgets')}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--primary)', 
                  fontWeight: 600, 
                  fontSize: '0.85rem', 
                  cursor: 'pointer',
                  marginLeft: 'auto'
                }}
              >
                Manage
              </button>
            </div>
            
            <div className="budget-progress-section">
              {budgetStatus.slice(0, 5).map((b, idx) => (
                <div key={idx} className="progress-item">
                  <div className="progress-header">
                    <div className="progress-category">
                      <span className="category-dot" style={{ backgroundColor: b.color }}></span>
                      <span>{b.category}</span>
                    </div>
                    <span className="progress-values">
                      {formatCurrency(b.spent)} / {formatCurrency(b.limit)}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div 
                      className="progress-fill" 
                      style={{ 
                        width: `${b.ratio}%`, 
                        backgroundColor: b.rawRatio >= 100 
                          ? 'var(--expense)' 
                          : b.rawRatio >= 80 
                            ? 'var(--warning)' 
                            : b.color 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Savings Goals Card */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Target size={18} color="var(--primary)" /> Savings Goals
              </h2>
              <button 
                onClick={() => setActiveTab('goals')}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--primary)', 
                  fontWeight: 600, 
                  fontSize: '0.85rem', 
                  cursor: 'pointer',
                  marginLeft: 'auto'
                }}
              >
                Track
              </button>
            </div>
            
            <div className="goals-list">
              {goals.slice(0, 3).map((goal, idx) => {
                const percent = goal.targetAmount > 0 
                  ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) 
                  : 0;
                return (
                  <div key={goal.id || idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                      <span style={{ color: 'var(--text-primary)' }}>{goal.title}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div className="goal-progress-bar" style={{ height: '8px' }}>
                        <div 
                          className="goal-progress-fill" 
                          style={{ 
                            width: `${percent}%`, 
                            backgroundColor: goal.color || 'var(--primary)',
                            height: '100%' 
                          }}
                        ></div>
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, minWidth: '30px' }}>
                        {Math.round(percent)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
