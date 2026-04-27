export default function ProgressBar({ pct, color }) {
  return (
    <div style={{ height: 5, background: 'var(--color-background-secondary)', borderRadius: 4, overflow: 'hidden', marginTop: 6 }}>
      <div style={{ height: '100%', width: `${Math.min(pct, 100)}%`, background: color, borderRadius: 4, transition: 'width 0.4s' }} />
    </div>
  );
}
