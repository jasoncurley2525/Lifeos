import { NavLink } from 'react-router-dom';
import {
  ShoppingCart,
  UtensilsCrossed,
  Wrench,
  DollarSign,
  Dumbbell,
  Plane,
  ShoppingBag,
} from 'lucide-react';

const TABS = [
  { label: 'Grocery', emoji: '🛒', icon: ShoppingCart, path: '/grocery' },
  { label: 'Dining', emoji: '🍽', icon: UtensilsCrossed, path: '/dining' },
  { label: 'Services', emoji: '🔧', icon: Wrench, path: '/services' },
  { label: 'Finance', emoji: '💰', icon: DollarSign, path: '/finance' },
  { label: 'Fitness', emoji: '💪', icon: Dumbbell, path: '/fitness' },
  { label: 'Travel', emoji: '✈️', icon: Plane, path: '/travel' },
  { label: 'Shopping', emoji: '🛍', icon: ShoppingBag, path: '/shopping' },
];

export default function TabBar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-[61px] z-10 shadow-sm">
      <div className="flex overflow-x-auto scrollbar-hide">
        {TABS.map(({ label, emoji, path }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex-1 min-w-[90px] flex flex-col items-center gap-0.5 py-2 px-3 text-xs font-medium transition-colors border-b-2 ${
                isActive
                  ? 'border-indigo-500 text-indigo-600 bg-indigo-50'
                  : 'border-transparent text-gray-500 hover:text-indigo-500 hover:bg-gray-50'
              }`
            }
          >
            <span className="text-lg leading-none">{emoji}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
