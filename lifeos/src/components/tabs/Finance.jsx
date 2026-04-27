import { useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import { callClaude } from '../../utils/callClaude';
import { inp, btn, lbl } from '../../utils/styles';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

const budgetDefaults = [
  { name: 'Rent',          budget: 1200, spent: 1200 },
  { name: 'Groceries',     budget: 300,  spent: 210  },
  { name: 'Dining Out',    budget: 200,  spent: 165  },
  { name: 'Gas',           budget: 150,  spent: 90   },
  { name: 'Entertainment', budget: 100,  spent: 75   },
  { name: 'Shopping',      budget: 150,  spent: 200  },
];

const savingsDefaults = [
  { name: 'Emergency Fund', target: 5000, saved: 1200 },
  { name: 'Vacation',       target: 2000, saved: 450  },
  { name: 'Tux & Clothes',  target: 500,  saved: 120  },
];

export default function Finance() {
  const [budgets, setBudgets] = useStorage('budgets', budgetDefaults);
  const [savingsGoals, setSavingsGoals] = useStorage('savingsGoals', savingsDefaults);
  const [financeQ, setFinanceQ] = useState('');
  const [financeResult, setFinanceResult] = useStorage('financeResult', '');
  const [financeLoading, setFinanceLoading] = useState(false);

  const totalBudget = budgets.reduce((a, b) => a + b.budget, 0);
  const totalSpent  = budgets.reduce((a, b) => a + b.spent,  0);
  const remaining   = totalBudget - totalSpent;

  const updateSpent = (i, val) => {
    const u = [...budgets];
    u[i] = { ...u[i], spent: Number(val) };
    setBudgets(u);
  };

  const updateSavings = (i, val) => {
    const u = [...savingsGoals];
    u[i] = { ...u[i], saved: Number(val) };
    setSavingsGoals(u);
  };

  const fetchFinance = async () => {
    if (!financeQ.trim()) return;
    setFinanceLoading(true);
    setFinanceResult('');
    const summary = budgets.map(b => `${b.name}: $${b.spent}/$${b.budget}`).join(', ');
    const goals   = savingsGoals.map(g => `${g.name}: $${g.saved}/$${g.target}`).join(', ');
    const r = await callClaude(`You are a personal finance advisor. Budget: ${summary}. Savings goals: ${goals}. Total budget: $${totalBudget}, spent: $${totalSpent}, remaining: $${remaining}. Question: "${financeQ}". Give practical, specific, actionable advice.`);
    setFinanceResult(r);
    setFinanceLoading(false);
  };

  return (
    <div>
      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Monthly budget', val: `$${totalBudget.toLocaleString()}`, color: '' },
          { label: 'Spent so far',   val: `$${totalSpent.toLocaleString()}`,  color: '' },
          { label: 'Remaining',      val: `$${remaining.toLocaleString()}`,   color: remaining >= 0 ? 'text-green-700' : 'text-red-600' },
        ].map((m, i) => (
          <div key={i} className="bg-gray-100 rounded-lg px-3 py-3">
            <div className="text-xs text-gray-500 mb-1">{m.label}</div>
            <div className={`text-base font-medium ${m.color || 'text-gray-900'}`}>{m.val}</div>
          </div>
        ))}
      </div>

      {/* Budget bars */}
      {budgets.map((b, i) => {
        const pct      = Math.min(Math.round((b.spent / b.budget) * 100), 100);
        const over     = b.spent > b.budget;
        const barColor = over ? 'bg-red-500' : pct > 80 ? 'bg-amber-500' : 'bg-green-600';
        return (
          <div key={i} className="mb-3">
            <div className="flex justify-between items-center text-sm mb-1">
              <span className="font-medium text-gray-900">{b.name}</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={b.spent}
                  onChange={e => updateSpent(i, e.target.value)}
                  className="w-16 px-2 py-0.5 text-xs rounded border border-gray-300 bg-white text-gray-900 focus:outline-none"
                />
                <span className="text-xs text-gray-500">/ ${b.budget}</span>
              </div>
            </div>
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div className={`h-full ${barColor} rounded-full transition-all`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}

      {/* Savings goals */}
      <div className="mt-4 mb-4">
        <p className="text-sm font-medium mb-3">Savings goals</p>
        {savingsGoals.map((g, i) => {
          const pct = Math.min(Math.round((g.saved / g.target) * 100), 100);
          return (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-center text-sm mb-1">
                <span className="font-medium text-gray-900">{g.name}</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={g.saved}
                    onChange={e => updateSavings(i, e.target.value)}
                    className="w-16 px-2 py-0.5 text-xs rounded border border-gray-300 bg-white text-gray-900 focus:outline-none"
                  />
                  <span className="text-xs text-gray-500">/ ${g.target.toLocaleString()}</span>
                  <span className="text-xs text-blue-600">{pct}%</span>
                </div>
              </div>
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* AI advisor */}
      <div className="border-t border-gray-200 pt-3">
        <label className={lbl}>Ask your AI finance advisor</label>
        <div className="flex gap-2">
          <input
            className={`${inp} flex-1`}
            value={financeQ}
            onChange={e => setFinanceQ(e.target.value)}
            placeholder="How can I cut spending? Where am I overspending?"
            onKeyDown={e => e.key === 'Enter' && fetchFinance()}
          />
          <button className={btn} onClick={fetchFinance}>Ask</button>
        </div>
        {financeLoading && <Spinner />}
        {financeResult && <AIBox text={financeResult} />}
      </div>
    </div>
  );
}
