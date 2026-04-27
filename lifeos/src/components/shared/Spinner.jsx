export default function Spinner() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '1.5rem 0', color: 'var(--color-text-secondary)', fontSize: 13 }}>
      <div style={{ width: 18, height: 18, border: '2px solid var(--color-border-tertiary)', borderTopColor: 'var(--color-text-secondary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', flexShrink: 0 }} />
      Getting your answer...
    </div>
  );
}
