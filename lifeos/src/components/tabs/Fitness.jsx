import { Dumbbell } from 'lucide-react';
import Card from '../shared/Card';

export default function Fitness() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        <div className="bg-purple-100 p-3 rounded-xl">
          <Dumbbell size={24} className="text-purple-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Fitness</h2>
          <p className="text-sm text-gray-500">Workouts, gyms & health optimization</p>
        </div>
      </div>
      <Card title="Coming Soon">
        <p className="text-gray-500 text-sm">
          Find the best-value gyms near you, get AI workout plans, track your activity,
          compare fitness memberships, and discover free workout options in your area.
        </p>
      </Card>
    </div>
  );
}
