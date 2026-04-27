import Spinner from './Spinner';
import AIBox from './AIBox';

export const Section = ({ title, children }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>{title}</div>
    {children}
  </div>
);

export const Row = ({ children }) => (
  <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>{children}</div>
);

export const Lbl = ({ children }) => (
  <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 5, fontWeight: 500 }}>{children}</div>
);

export const Inp = ({ style = {}, ...p }) => (
  <input
    style={{ width: '100%', padding: '9px 12px', fontSize: 13, borderRadius: 10, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-primary)', color: 'var(--color-text-primary)', boxSizing: 'border-box', outline: 'none', ...style }}
    {...p}
  />
);

export const Btn = ({ children, full, style = {}, ...p }) => (
  <button
    style={{ padding: '9px 18px', fontSize: 13, borderRadius: 10, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', cursor: 'pointer', color: 'var(--color-text-primary)', fontWeight: 500, width: full ? '100%' : 'auto', ...style }}
    {...p}
  >
    {children}
  </button>
);

export const SegBtn = ({ options, value, onChange }) => (
  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {options.map(o => (
      <Btn
        key={o}
        onClick={() => onChange(o)}
        style={{ border: value === o ? '1.5px solid var(--color-border-primary)' : '0.5px solid var(--color-border-tertiary)', fontWeight: value === o ? 500 : 400, padding: '7px 14px' }}
      >
        {o}
      </Btn>
    ))}
  </div>
);

export const AskBox = ({ value, onChange, onAsk, placeholder, loading, result }) => (
  <div>
    <Row>
      <Inp style={{ flex: 1 }} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} onKeyDown={e => e.key === 'Enter' && onAsk()} />
      <Btn onClick={onAsk}>Ask ↗</Btn>
    </Row>
    {loading && <Spinner />}
    {result && <AIBox text={result} />}
  </div>
);
