import React, { useState, useEffect } from 'react';
import './App.css';
import { 
  LayoutDashboard, 
  ArrowUpDown, 
  PieChart, 
  Target, 
  Sun, 
  Moon, 
  Sparkles,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  DollarSign
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Budgets from './components/Budgets';
import Goals from './components/Goals';
const initialBudgets = [
  { category: 'Food & Dining', limit: 5000, color: '#f97316' },
  { category: 'Shopping', limit: 3000, color: '#eab308' },
  { category: 'Housing & Rent', limit: 15000, color: '#6366f1' },
  { category: 'Transportation', limit: 2000, color: '#a855f7' },
  { category: 'Utilities', limit: 4000, color: '#0ea5e9' },
  { category: 'Entertainment', limit: 3000, color: '#ec4899' },
  { category: 'Health & Fitness', limit: 2000, color: '#14b8a6' },
  { category: 'Education', limit: 5000, color: '#3b82f6' },
  { category: 'Travel', limit: 6000, color: '#f43f5e' },
  { category: 'Investments', limit: 10000, color: '#10b981' },
  { category: 'Miscellaneous', limit: 1000, color: '#64748b' }
];

function App() {
  // Load initial state from LocalStorage or start empty
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });
  
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('budgets');
    return saved ? JSON.parse(saved) : initialBudgets;
  });

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('goals');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

  // Clear all data
  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data and start fresh?')) {
      localStorage.removeItem('transactions');
      localStorage.removeItem('budgets');
      localStorage.removeItem('goals');
      
      window.location.reload();
    }
  };

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Helpers for calculations
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  const currentBalance = totalIncome - totalExpense;

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            transactions={transactions} 
            budgets={budgets} 
            goals={goals} 
            setGoals={setGoals}
            currentBalance={currentBalance}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            setActiveTab={setActiveTab}
          />
        );
      case 'transactions':
        return (
          <Transactions 
            transactions={transactions} 
            setTransactions={setTransactions} 
            budgets={budgets}
          />
        );
      case 'budgets':
        return (
          <Budgets 
            transactions={transactions} 
            budgets={budgets} 
            setBudgets={setBudgets}
          />
        );
      case 'goals':
        return (
          <Goals 
            goals={goals} 
            setGoals={setGoals} 
            currentBalance={currentBalance}
          />
        );
      default:
        return <div>Tab not found</div>;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar navigation */}
      <aside className="sidebar">
        <div className="logo-section">
          <div className="logo-icon">
            <Sparkles size={22} fill="rgba(255,255,255,0.2)" />
          </div>
          <span className="logo-text">AuraBudget</span>
        </div>

        <nav className="nav-links">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          
          <button 
            className={`nav-item ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            <ArrowUpDown size={20} />
            <span>Transactions</span>
          </button>

          <button 
            className={`nav-item ${activeTab === 'budgets' ? 'active' : ''}`}
            onClick={() => setActiveTab('budgets')}
          >
            <PieChart size={20} />
            <span>Budgets</span>
          </button>

          <button 
            className={`nav-item ${activeTab === 'goals' ? 'active' : ''}`}
            onClick={() => setActiveTab('goals')}
          >
            <Target size={20} />
            <span>Savings Goals</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === 'light' ? (
              <>
                <Moon size={18} />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <Sun size={18} />
                <span>Light Mode</span>
              </>
            )}
          </button>

          <button 
            className="theme-toggle-btn" 
            onClick={handleClearData}
            style={{ 
              backgroundColor: 'rgba(239, 68, 68, 0.05)', 
              borderColor: 'rgba(239, 68, 68, 0.2)',
              color: 'var(--expense)'
            }}
          >
            <RefreshCw size={16} />
            <span>Clear All Data</span>
          </button>
        </div>
      </aside>

      {/* Main content body */}
      <main className="main-content">
        {renderActiveTabContent()}
      </main>
    </div>
  );
}

export default App;
