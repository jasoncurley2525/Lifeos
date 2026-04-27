import { Wrench } from 'lucide-react';
import Card from '../shared/Card';

export default function Services() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        <div className="bg-blue-100 p-3 rounded-xl">
          <Wrench size={24} className="text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Services</h2>
          <p className="text-sm text-gray-500">Manage subscriptions & local services</p>
        </div>
      </div>
      <Card title="Coming Soon">
        <p className="text-gray-500 text-sm">
          Track all your subscriptions in one place, get alerts for price hikes,
          find cheaper alternatives, and manage local service providers like cleaners,
          handymen, and more.
        </p>
      </Card>
    </div>
  );
}
