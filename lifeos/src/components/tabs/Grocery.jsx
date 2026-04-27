import { ShoppingCart } from 'lucide-react';
import Card from '../shared/Card';

export default function Grocery() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        <div className="bg-green-100 p-3 rounded-xl">
          <ShoppingCart size={24} className="text-green-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Grocery</h2>
          <p className="text-sm text-gray-500">Smart shopping lists & price comparison</p>
        </div>
      </div>
      <Card title="Coming Soon">
        <p className="text-gray-500 text-sm">
          This tab will help you build optimized grocery lists, compare prices across
          local stores, find coupons, and reduce food waste — saving you time and money
          every week.
        </p>
      </Card>
    </div>
  );
}
