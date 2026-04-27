import { MapPin, Calendar } from 'lucide-react';

const CITY = 'San Francisco';

export default function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">LifeOS</h1>
      <div className="flex items-center gap-4 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <MapPin size={14} className="text-indigo-400" />
          {CITY}
        </span>
        <span className="flex items-center gap-1">
          <Calendar size={14} className="text-indigo-400" />
          {today}
        </span>
      </div>
    </header>
  );
}
