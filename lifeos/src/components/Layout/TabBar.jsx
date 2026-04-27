import { NavLink } from 'react-router-dom';

const TABS = [
  { id: 'Grocery',  icon: '🛒', path: '/grocery'  },
  { id: 'Dining',   icon: '🍽', path: '/dining'   },
  { id: 'Services', icon: '🔧', path: '/services' },
  { id: 'Finance',  icon: '💰', path: '/finance'  },
  { id: 'Fitness',  icon: '💪', path: '/fitness'  },
  { id: 'Travel',   icon: '✈️', path: '/travel'   },
  { id: 'Shopping', icon: '🛍', path: '/shopping' },
];

export default function TabBar() {
  return (
    <div style={{ display: 'flex', gap: 6, marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: 4 }}>
      {TABS.map(t => (
        <NavLink
          key={t.id}
          to={t.path}
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            fontSize: 13,
            borderRadius: 12,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            textDecoration: 'none',
            border: isActive ? '1.5px solid var(--color-border-primary)' : '0.5px solid var(--color-border-tertiary)',
            background: isActive ? 'var(--color-background-secondary)' : 'transparent',
            fontWeight: isActive ? 500 : 400,
            color: 'var(--color-text-primary)',
          })}
        >
          <span style={{ fontSize: 14 }}>{t.icon}</span>
          {t.id}
        </NavLink>
      ))}
    </div>
  );
}
