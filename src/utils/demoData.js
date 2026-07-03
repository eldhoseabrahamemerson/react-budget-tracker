// Initial mock data for the budget management application

export const initialBudgets = [
  { category: 'Housing', limit: 1200, color: 'var(--color-housing)' },
  { category: 'Food & Dining', limit: 500, color: 'var(--color-food)' },
  { category: 'Utilities', limit: 300, color: 'var(--color-utilities)' },
  { category: 'Transportation', limit: 250, color: 'var(--color-transport)' },
  { category: 'Entertainment', limit: 200, color: 'var(--color-entertainment)' },
  { category: 'Shopping', limit: 300, color: 'var(--color-shopping)' },
  { category: 'Health & Fitness', limit: 150, color: 'var(--color-health)' },
  { category: 'Miscellaneous', limit: 100, color: 'var(--color-misc)' }
];

export const initialTransactions = [
  // Incomes
  {
    id: 't-1',
    description: 'Monthly Salary',
    amount: 3500,
    date: '2026-06-01',
    category: 'Salary',
    type: 'income',
    notes: 'Regular salary check'
  },
  {
    id: 't-2',
    description: 'Freelance Design Project',
    amount: 750,
    date: '2026-06-15',
    category: 'Freelance',
    type: 'income',
    notes: 'Final payment for website redesign'
  },
  {
    id: 't-3',
    description: 'Dividends Payment',
    amount: 120,
    date: '2026-06-25',
    category: 'Investments',
    type: 'income',
    notes: 'Quarterly dividends'
  },

  // Expenses
  {
    id: 't-4',
    description: 'Apartment Rent',
    amount: 1100,
    date: '2026-06-02',
    category: 'Housing',
    type: 'expense',
    notes: 'Rent for June'
  },
  {
    id: 't-5',
    description: 'Supermarket Grocery Run',
    amount: 185.50,
    date: '2026-06-05',
    category: 'Food & Dining',
    type: 'expense',
    notes: 'Weekly groceries'
  },
  {
    id: 't-6',
    description: 'Electricity & Gas Bill',
    amount: 142.30,
    date: '2026-06-08',
    category: 'Utilities',
    type: 'expense',
    notes: 'May usage bill'
  },
  {
    id: 't-7',
    description: 'Subway Pass & Taxi',
    amount: 65.00,
    date: '2026-06-10',
    category: 'Transportation',
    type: 'expense',
    notes: 'Monthly transit reload'
  },
  {
    id: 't-8',
    description: 'Netflix & Spotify Premium',
    amount: 29.98,
    date: '2026-06-12',
    category: 'Entertainment',
    type: 'expense',
    notes: 'Digital subscriptions'
  },
  {
    id: 't-9',
    description: 'Dinner at Steakhouse',
    amount: 125.00,
    date: '2026-06-18',
    category: 'Food & Dining',
    type: 'expense',
    notes: 'Celebration dinner with partner'
  },
  {
    id: 't-10',
    description: 'New running shoes',
    amount: 110.00,
    date: '2026-06-20',
    category: 'Shopping',
    type: 'expense',
    notes: 'Asics Gel-Kayano'
  },
  {
    id: 't-11',
    description: 'Gym Membership Renewal',
    amount: 60.00,
    date: '2026-06-01',
    category: 'Health & Fitness',
    type: 'expense',
    notes: 'Monthly club dues'
  },
  {
    id: 't-12',
    description: 'Internet Bill',
    amount: 79.99,
    date: '2026-06-14',
    category: 'Utilities',
    type: 'expense',
    notes: 'Gigabit fiber internet'
  },
  {
    id: 't-13',
    description: 'Cinema Night Out',
    amount: 45.00,
    date: '2026-06-22',
    category: 'Entertainment',
    type: 'expense',
    notes: 'Tickets and snacks for Dune Part 3'
  },
  {
    id: 't-14',
    description: 'Organic Groceries',
    amount: 92.40,
    date: '2026-06-25',
    category: 'Food & Dining',
    type: 'expense',
    notes: 'Whole Foods purchase'
  },
  {
    id: 't-15',
    description: 'Mobile Phone Plan',
    amount: 45.00,
    date: '2026-06-28',
    category: 'Utilities',
    type: 'expense',
    notes: '5G unlimited plan'
  },
  {
    id: 't-16',
    description: 'Coffee Beans & Pastries',
    amount: 18.20,
    date: '2026-06-29',
    category: 'Food & Dining',
    type: 'expense',
    notes: 'Local cafe support'
  }
];

export const initialGoals = [
  {
    id: 'g-1',
    title: 'Emergency Fund',
    targetAmount: 5000,
    currentAmount: 3200,
    deadline: '2026-12-31',
    category: 'Savings',
    color: 'var(--color-housing)'
  },
  {
    id: 'g-2',
    title: 'Europe Summer Trip',
    targetAmount: 3000,
    currentAmount: 1200,
    deadline: '2027-06-30',
    category: 'Travel',
    color: 'var(--color-entertainment)'
  },
  {
    id: 'g-3',
    title: 'New Developer MacBook Pro',
    targetAmount: 2400,
    currentAmount: 1800,
    deadline: '2026-09-15',
    category: 'Technology',
    color: 'var(--color-shopping)'
  }
];
