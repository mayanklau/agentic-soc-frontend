import { COLORS, SEVERITY } from '../../utils/theme';

/* ─── Badge ──────────────────────────────────────────────────────── */
export const Badge = ({ severity, children, style }) => {
  const s = SEVERITY[severity] || SEVERITY.info;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 10px',
      borderRadius: 3, fontSize: 10, fontWeight: 700, letterSpacing: 1.2,
      fontFamily: "'JetBrains Mono', monospace",
      color: s.color, background: s.bg, border: `1px solid ${s.color}33`,
      textTransform: 'uppercase', ...style,
    }}>
      <span style={{
        width: 5, height: 5, borderRadius: '50%', background: s.color,
        animation: severity === 'critical' ? 'pulse 1s infinite' : 'none',
      }} />
      {children || s.label}
    </span>
  );
};

/* ─── MetricCard ─────────────────────────────────────────────────── */
export const MetricCard = ({ label, value, sub, accent = COLORS.cyan, trend, icon }) => (
  <div style={{
    background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 6,
    padding: '16px 20px', position: 'relative', overflow: 'hidden',
    borderTop: `2px solid ${accent}`,
  }}>
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${accent}44, transparent)` }} />
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <div style={{ fontSize: 10, color: COLORS.textDim, letterSpacing: 1.5, fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: accent, fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 4, fontFamily: "'JetBrains Mono', monospace" }}>{sub}</div>}
      </div>
      {icon && <div style={{ fontSize: 24, opacity: 0.3 }}>{icon}</div>}
    </div>
    {trend != null && (
      <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: trend > 0 ? COLORS.green : COLORS.red, fontFamily: "'JetBrains Mono', monospace" }}>
        {trend > 0 ? '▲' : '▼'} {Math.abs(trend)}% vs last 24h
      </div>
    )}
  </div>
);

/* ─── StatusDot ──────────────────────────────────────────────────── */
export const StatusDot = ({ status }) => {
  const c = status === 'active' ? COLORS.green : status === 'warning' ? COLORS.orange : status === 'error' ? COLORS.red : COLORS.textDim;
  return (
    <span style={{
      display: 'inline-block', width: 8, height: 8, borderRadius: '50%',
      background: c, boxShadow: `0 0 6px ${c}`,
      animation: status === 'active' ? 'pulse 2s infinite' : 'none',
    }} />
  );
};

/* ─── ProgressBar ────────────────────────────────────────────────── */
export const ProgressBar = ({ value, max = 100, color = COLORS.cyan, height = 4 }) => (
  <div style={{ height, background: COLORS.border, borderRadius: 2, overflow: 'hidden', width: '100%' }}>
    <div style={{ height: '100%', width: `${(value / max) * 100}%`, background: `linear-gradient(90deg, ${color}, ${color}88)`, borderRadius: 2, transition: 'width 0.6s ease' }} />
  </div>
);

/* ─── SectionHeader ──────────────────────────────────────────────── */
export const SectionHeader = ({ title, subtitle, actions }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
    <div>
      <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: COLORS.text, letterSpacing: 0.5, fontFamily: "'Space Grotesk', sans-serif" }}>{title}</h3>
      {subtitle && <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>{subtitle}</div>}
    </div>
    {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
  </div>
);

/* ─── ActionBtn ──────────────────────────────────────────────────── */
export const ActionBtn = ({ children, accent = COLORS.cyan, onClick, small, active }) => (
  <button onClick={onClick} style={{
    background: active ? `${accent}22` : 'transparent',
    border: `1px solid ${active ? accent : COLORS.border}`,
    color: active ? accent : COLORS.textDim,
    padding: small ? '4px 10px' : '6px 14px',
    borderRadius: 4, fontSize: small ? 10 : 11,
    fontFamily: "'JetBrains Mono', monospace",
    cursor: 'pointer', letterSpacing: 0.5, fontWeight: 600,
    textTransform: 'uppercase',
  }}>
    {children}
  </button>
);

/* ─── CardPanel ──────────────────────────────────────────────────── */
export const CardPanel = ({ children, style, glow }) => (
  <div style={{
    background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 20,
    ...(glow ? { boxShadow: `0 0 20px ${COLORS.cyan}11`, borderColor: COLORS.borderActive } : {}),
    ...style,
  }}>
    {children}
  </div>
);

/* ─── Table ──────────────────────────────────────────────────────── */
export const Table = ({ columns, rows }) => (
  <div style={{ overflowX: 'auto' }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
      <thead>
        <tr>
          {columns.map((c, i) => (
            <th key={i} style={{
              textAlign: 'left', padding: '8px 12px', color: COLORS.textDim,
              borderBottom: `1px solid ${COLORS.border}`, fontSize: 10,
              letterSpacing: 1.2, textTransform: 'uppercase', fontWeight: 600,
            }}>
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}08` }}>
            {columns.map((c, j) => (
              <td key={j} style={{ padding: '10px 12px', color: COLORS.text }}>
                {c.render ? c.render(r) : r[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ─── Terminal ───────────────────────────────────────────────────── */
export const Terminal = ({ lines, title = 'OUTPUT' }) => (
  <div style={{ background: COLORS.bgDeep, border: `1px solid ${COLORS.border}`, borderRadius: 6, overflow: 'hidden' }}>
    <div style={{ padding: '6px 12px', background: COLORS.border + '44', display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ display: 'flex', gap: 4 }}>
        {['#ff5f56', '#ffbd2e', '#27c93f'].map((c, i) => (
          <span key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
        ))}
      </div>
      <span style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1 }}>{title}</span>
    </div>
    <div style={{ padding: 12, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, lineHeight: 1.8, color: COLORS.green, maxHeight: 260, overflowY: 'auto' }}>
      {lines.map((l, i) => <div key={i}>{l}</div>)}
    </div>
  </div>
);

/* ─── Timeline ───────────────────────────────────────────────────── */
export const Timeline = ({ events }) => (
  <div style={{ position: 'relative', paddingLeft: 24 }}>
    <div style={{ position: 'absolute', left: 8, top: 0, bottom: 0, width: 1, background: COLORS.border }} />
    {events.map((e, i) => (
      <div key={i} style={{ marginBottom: 16, position: 'relative' }}>
        <div style={{ position: 'absolute', left: -20, top: 4, width: 10, height: 10, borderRadius: '50%', background: e.color || COLORS.cyan, border: `2px solid ${COLORS.bgCard}` }} />
        <div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "'JetBrains Mono', monospace", marginBottom: 2 }}>{e.time}</div>
        <div style={{ fontSize: 12, color: COLORS.text, fontWeight: 600 }}>{e.title}</div>
        {e.detail && <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>{e.detail}</div>}
      </div>
    ))}
  </div>
);
