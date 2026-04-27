import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/grocery',  label: '🛒 Grocery'  },
  { to: '/dining',   label: '🍽 Dining'   },
  { to: '/services', label: '🔧 Services' },
  { to: '/finance',  label: '💰 Finance'  },
  { to: '/fitness',  label: '💪 Fitness'  },
  { to: '/travel',   label: '✈️ Travel'   },
  { to: '/shopping', label: '🛍 Shopping' },
];

export default function TabBar() {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex flex-wrap gap-1.5">
        {tabs.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `px-3 py-1 text-xs rounded-full border cursor-pointer transition-colors ${
                isActive
                  ? 'border-gray-900 bg-gray-100 font-medium text-gray-900'
                  : 'border-gray-200 bg-transparent font-normal text-gray-700 hover:border-gray-400'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
