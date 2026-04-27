import { ShoppingBag } from 'lucide-react';
import Card from '../shared/Card';

export default function Shopping() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        <div className="bg-pink-100 p-3 rounded-xl">
          <ShoppingBag size={24} className="text-pink-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Shopping</h2>
          <p className="text-sm text-gray-500">Price tracking & deal alerts</p>
        </div>
      </div>
      <Card title="Coming Soon">
        <p className="text-gray-500 text-sm">
          Track prices on items you want, get notified when prices drop, find coupon
          codes automatically, compare across retailers, and discover the best time
          to buy based on historical pricing.
        </p>
      </Card>
    </div>
  );
}
