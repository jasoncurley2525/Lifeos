export default function StatGrid({ stats }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${stats.length}, 1fr)`, gap: 10, marginBottom: 20 }}>
      {stats.map((s, i) => (
        <div key={i} style={{ background: 'var(--color-background-secondary)', borderRadius: 12, padding: '14px 16px' }}>
          <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginBottom: 6, fontWeight: 500 }}>{s.label}</div>
          <div style={{ fontSize: 20, fontWeight: 500, color: s.color || 'var(--color-text-primary)' }}>{s.val}</div>
          {s.sub && <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginTop: 2 }}>{s.sub}</div>}
        </div>
      ))}
    </div>
  );
}
