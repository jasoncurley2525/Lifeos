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

const tabs = [
  { to: '/grocery',  icon: ShoppingCart,    label: 'Grocery'  },
  { to: '/dining',   icon: UtensilsCrossed, label: 'Dining'   },
  { to: '/services', icon: Wrench,          label: 'Services' },
  { to: '/finance',  icon: DollarSign,      label: 'Finance'  },
  { to: '/fitness',  icon: Dumbbell,        label: 'Fitness'  },
  { to: '/travel',   icon: Plane,           label: 'Travel'   },
  { to: '/shopping', icon: ShoppingBag,     label: 'Shopping' },
];

export default function TabBar() {
  return (
    <nav className="bg-white border-b border-gray-200 overflow-x-auto">
      <div className="flex min-w-max">
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-5 py-3 text-xs font-medium transition-colors border-b-2 ${
                isActive
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-indigo-500 hover:border-indigo-300'
              }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
