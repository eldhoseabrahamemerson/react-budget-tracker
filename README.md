# AuraBudget 🪙

AuraBudget is a premium, fully responsive React.js dashboard application designed for personal finance tracking, transactions ledger management, category-based budget allocation, and savings goal planning. 

Built with modern design philosophies including **glassmorphism**, dynamic dark/light mode integration, fluid micro-animations, and custom SVG charting, AuraBudget delivers a high-end financial user experience.

---

## ✨ Key Features

- **📊 Comprehensive Financial Dashboard**:
  - Live trackers for **Net Balance**, **Total Incomes**, and **Total Expenses** formatted in Indian Rupees (₹) with proper `en-IN` numeric formatting.
  - Bespoke **SVG Donut Chart** illustrating percentage category distribution of expenditures.
  - Budget depletion warnings (warning threshold at 80%, critical alert status at 100%).
  - Recent transaction feed showing a brief preview of the latest activity.

- **💸 Transaction Ledger (CRUD)**:
  - Add, edit, and delete transactions (income or expense) via responsive modal forms.
  - Real-time text search across descriptions and notes.
  - Multi-filtering by type (Income vs Expense) and category.
  - Sorting ledger list by date (newest/oldest) and amount (high/low).

- **🎯 Category Budget Planner**:
  - Assign custom target limits per category (e.g., Housing, Food, Transportation, Shopping).
  - Progress bars automatically transition colors based on spending status (Green ➜ Amber ➜ Red).
  - Add custom categories with dynamic, randomly assigned accent colors.

- **🏆 Savings Goals Milestones**:
  - Plan ahead by defining savings targets with calendar deadlines.
  - Interactive Deposit / Withdraw modals to adjust goal progression.
  - Remaining days count calculation alerting user to overdue goals or approaching deadlines.

- **🌗 Glassmorphic Dark & Light Themes**:
  - Beautiful visual presentation featuring backdrop-filters, custom color palettes, and theme transition switches.
  - Fully responsive grid layouts adjusting cleanly across mobile, tablet, and widescreen desktop displays.

- **💾 LocalStorage Sync & Clear Data**:
  - State changes are persisted across page reloads.
  - A **Clear All Data** option lets you wipe all transactions, budgets, and goals to start completely fresh.

---

## 🛠️ Tech Stack

- **Framework**: [React.js](https://react.dev/) (Functional Components, Hooks: `useState`, `useEffect`, `useMemo`)
- **Build Tool**: [Vite](https://vitejs.dev/) (optimized for rapid development and builds)
- **Icons**: [Lucide React](https://lucide.dev/) (modern vector icon sets)
- **Styling**: Vanilla CSS with custom CSS variables and utility definitions.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v16.0 or higher) and [npm](https://www.npmjs.com/) installed on your machine.

### Installation

1. Navigate to the project directory:
   ```bash
   cd budget-manager
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the local development server:
   ```bash
   npm run dev
   ```
   Open **`http://localhost:5173`** in your browser to view the application.

### Building for Production

To compile and optimize the application files for production deployment:
```bash
npm run build
```
The compiled static assets will be outputted to the `dist/` directory.

---

## 📂 Project Structure

```text
budget-manager/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx      # SVG Chart, recent items, metrics & warning banners
│   │   ├── Transactions.jsx   # Ledger listing, filters, search, & CRUD modals
│   │   ├── Budgets.jsx        # Budget limits monitoring & category editor
│   │   └── Goals.jsx          # Saving goal targets, countdowns, & funding popups
│   ├── utils/
│   │   └── demoData.js        # Mock data (Income/Expense ledgers, Budgets)
│   ├── App.css                # Premium styling variables, animations, dark mode rules
│   ├── App.jsx                # Main controller, tab routers, localStorage handlers
│   ├── index.css              # Minimal resets
│   └── main.jsx               # React DOM entry point
├── index.html                 # HTML structure & SEO meta headers
├── package.json               # Scripts & dependencies
└── vite.config.js             # Bundler settings
```

---

