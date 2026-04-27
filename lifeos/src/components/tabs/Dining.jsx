import { UtensilsCrossed } from 'lucide-react';
import Card from '../shared/Card';

export default function Dining() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        <div className="bg-orange-100 p-3 rounded-xl">
          <UtensilsCrossed size={24} className="text-orange-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Dining</h2>
          <p className="text-sm text-gray-500">Restaurant deals & meal planning</p>
        </div>
      </div>
      <Card title="Coming Soon">
        <p className="text-gray-500 text-sm">
          Discover nearby restaurants with the best value, track dining spend, find
          happy hour deals, and get AI-powered meal recommendations based on your
          preferences and budget.
        </p>
      </Card>
    </div>
  );
}
