export default function Card({ children, style = {} }) {
  return (
    <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 14, padding: '14px 16px', marginBottom: 10, ...style }}>
      {children}
    </div>
  );
}
