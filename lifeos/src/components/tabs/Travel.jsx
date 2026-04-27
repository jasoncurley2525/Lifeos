import { Plane } from 'lucide-react';
import Card from '../shared/Card';

export default function Travel() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        <div className="bg-sky-100 p-3 rounded-xl">
          <Plane size={24} className="text-sky-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Travel</h2>
          <p className="text-sm text-gray-500">Flights, hotels & trip planning</p>
        </div>
      </div>
      <Card title="Coming Soon">
        <p className="text-gray-500 text-sm">
          Get AI-curated travel deals, track flight prices, plan itineraries, find
          rewards card opportunities, and optimize your trips for the best experience
          at the lowest cost.
        </p>
      </Card>
    </div>
  );
}
