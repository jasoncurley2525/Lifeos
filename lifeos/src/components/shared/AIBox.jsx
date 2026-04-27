export default function AIBox({ text }) {
  return (
    <div style={{ background: 'var(--color-background-secondary)', borderRadius: 12, padding: '14px 16px', marginTop: 12, fontSize: 13, lineHeight: 1.8, color: 'var(--color-text-primary)', whiteSpace: 'pre-wrap', borderLeft: '3px solid var(--color-border-info)' }}>
      <div style={{ fontSize: 11, color: 'var(--color-text-info)', fontWeight: 500, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI Response</div>
      {text}
    </div>
  );
}
