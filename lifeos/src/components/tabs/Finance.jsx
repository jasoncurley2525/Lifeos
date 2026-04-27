import { useState } from 'react';
import { callClaude } from '../../utils/callClaude';
import { useStorage } from '../../hooks/useStorage';
import { Section, Inp, AskBox } from '../shared/UI';
import StatGrid from '../shared/StatGrid';
import ProgressBar from '../shared/ProgressBar';

const budgetDef = [
  { name: 'Rent',          budget: 1200, spent: 1200 },
  { name: 'Groceries',     budget: 300,  spent: 210  },
  { name: 'Dining Out',    budget: 200,  spent: 165  },
  { name: 'Gas',           budget: 150,  spent: 90   },
  { name: 'Entertainment', budget: 100,  spent: 75   },
  { name: 'Shopping',      budget: 150,  spent: 200  },
];

const savingsDef = [
  { name: 'Emergency Fund', target: 5000, saved: 1200 },
  { name: 'Vacation',       target: 2000, saved: 450  },
  { name: 'Tux & Clothes',  target: 500,  saved: 120  },
];

export default function Finance() {
  const [budgets, setBudgets]           = useStorage('budgets', budgetDef);
  const [savingsGoals, setSavingsGoals] = useStorage('savingsGoals', savingsDef);
  const [financeQ, setFinanceQ]         = useState('');
  const [financeResult, setFinanceResult] = useStorage('financeResult', '');
  const [financeLoading, setFinanceLoading] = useState(false);

  const totalBudget = budgets.reduce((a, b) => a + b.budget, 0);
  const totalSpent  = budgets.reduce((a, b) => a + b.spent, 0);
  const remaining   = totalBudget - totalSpent;

  const updateSpent = (i, v) => {
    const u = [...budgets];
    u[i] = { ...u[i], spent: Number(v) };
    setBudgets(u);
  };

  const updateSaved = (i, v) => {
    const u = [...savingsGoals];
    u[i] = { ...u[i], saved: Number(v) };
    setSavingsGoals(u);
  };

  const askFinance = async () => {
    setFinanceLoading(true);
    setFinanceResult('');
    const summary = budgets.map(b => `${b.name}: $${b.spent}/$${b.budget}`).join(', ');
    const goals   = savingsGoals.map(g => `${g.name}: $${g.saved}/$${g.target}`).join(', ');
    const r = await callClaude(
      `Personal finance advisor. Budget: ${summary}. Goals: ${goals}. Remaining: $${remaining}. Question: "${financeQ}". Give practical specific advice.`
    );
    setFinanceResult(r);
    setFinanceLoading(false);
  };

  return (
    <div>
      <StatGrid stats={[
        { label: 'Monthly budget', val: `$${totalBudget.toLocaleString()}` },
        { label: 'Spent', val: `$${totalSpent.toLocaleString()}`, color: totalSpent > totalBudget ? '#A32D2D' : 'var(--color-text-primary)' },
        { label: 'Remaining', val: `$${Math.abs(remaining).toLocaleString()}`, color: remaining >= 0 ? '#3B6D11' : '#A32D2D', sub: remaining < 0 ? 'over budget' : 'left this month' },
      ]} />

      <Section title="Monthly spending">
        {budgets.map((b, i) => {
          const pct = Math.round((b.spent / b.budget) * 100);
          const over = b.spent > b.budget;
          return (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{b.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Inp type="number" value={b.spent} onChange={e => updateSpent(i, e.target.value)} style={{ width: 64, padding: '4px 8px', fontSize: 12 }} />
                  <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>/ ${b.budget}</span>
                  <span style={{ fontSize: 11, fontWeight: 500, color: over ? '#A32D2D' : pct > 80 ? '#854F0B' : '#3B6D11' }}>{pct}%</span>
                </div>
              </div>
              <ProgressBar pct={pct} color={over ? '#E24B4A' : pct > 80 ? '#EF9F27' : '#639922'} />
            </div>
          );
        })}
      </Section>

      <Section title="Savings goals">
        {savingsGoals.map((g, i) => {
          const pct = Math.round((g.saved / g.target) * 100);
          return (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{g.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Inp type="number" value={g.saved} onChange={e => updateSaved(i, e.target.value)} style={{ width: 72, padding: '4px 8px', fontSize: 12 }} />
                  <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>/ ${g.target.toLocaleString()}</span>
                  <span style={{ fontSize: 11, fontWeight: 500, color: '#185FA5' }}>{pct}%</span>
                </div>
              </div>
              <ProgressBar pct={pct} color="#378ADD" />
            </div>
          );
        })}
      </Section>

      <Section title="Ask your finance advisor">
        <AskBox
          value={financeQ}
          onChange={setFinanceQ}
          placeholder="Where am I overspending? How do I save $200 this month?"
          loading={financeLoading}
          result={financeResult}
          onAsk={askFinance}
        />
      </Section>
    </div>
  );
}
