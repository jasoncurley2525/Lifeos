import { DollarSign } from 'lucide-react';
import Card from '../shared/Card';

export default function Finance() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        <div className="bg-emerald-100 p-3 rounded-xl">
          <DollarSign size={24} className="text-emerald-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Finance</h2>
          <p className="text-sm text-gray-500">Budget tracking & savings insights</p>
        </div>
      </div>
      <Card title="Coming Soon">
        <p className="text-gray-500 text-sm">
          Connect your accounts to track spending across all categories, set budgets,
          get AI-powered savings recommendations, and monitor your financial health
          at a glance.
        </p>
      </Card>
    </div>
  );
}
