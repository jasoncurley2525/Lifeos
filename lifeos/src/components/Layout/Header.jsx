export default function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <h2 style={{ fontSize: 22, fontWeight: 500, margin: 0 }}>LifeOS</h2>
        <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>your everyday optimizer</span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginTop: 2 }}>
        Tampa, FL · {today}
      </div>
    </div>
  );
}
