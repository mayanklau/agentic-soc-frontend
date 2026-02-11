import { COLORS, SEVERITY } from '../../utils/theme';
import { MetricCard, CardPanel, SectionHeader, ActionBtn, Badge, ProgressBar } from '../shared';

const ALERTS = [
  { id: 'ALT-4821', title: 'Suspicious outbound connection to known C2', severity: 'critical', source: 'EDR', host: 'WRK-045', user: 'j.smith', score: 96, time: '14:23:01', status: 'escalated' },
  { id: 'ALT-4820', title: 'Brute force attempt on admin portal', severity: 'high', source: 'WAF', host: 'WEB-002', user: '—', score: 82, time: '14:22:14', status: 'investigating' },
  { id: 'ALT-4819', title: 'PowerShell encoded command execution', severity: 'high', source: 'Sysmon', host: 'WRK-045', user: 'j.smith', score: 79, time: '14:21:55', status: 'new' },
  { id: 'ALT-4818', title: 'Anomalous DNS query volume spike', severity: 'medium', source: 'DNS', host: 'DC-001', user: 'system', score: 64, time: '14:20:30', status: 'new' },
  { id: 'ALT-4817', title: 'Failed login from new geography', severity: 'low', source: 'Azure AD', host: '—', user: 'm.jones', score: 38, time: '14:19:45', status: 'dismissed' },
  { id: 'ALT-4816', title: 'Large file upload to cloud storage', severity: 'medium', source: 'DLP', host: 'WRK-112', user: 'a.chen', score: 55, time: '14:18:22', status: 'new' },
];

const STATUS_STYLES = {
  escalated: { color: COLORS.red, bg: COLORS.redDim },
  investigating: { color: COLORS.orange, bg: COLORS.orangeDim },
  dismissed: { color: COLORS.textDim, bg: '#4a556822' },
  new: { color: COLORS.cyan, bg: COLORS.borderActive },
};

export default function TriageAgent() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard label="Pending Triage" value="23" accent={COLORS.orange} icon="📋" />
        <MetricCard label="Escalated" value="7" accent={COLORS.red} icon="🔺" />
        <MetricCard label="Auto-Dismissed" value="156" sub="Last 24h" accent={COLORS.green} icon="✓" trend={22} />
        <MetricCard label="Avg Score" value="67.4" sub="Confidence threshold: 70" accent={COLORS.yellow} icon="🎯" />
        <MetricCard label="MTTT" value="12s" sub="Mean Time to Triage" accent={COLORS.cyan} icon="⏱" trend={-30} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '5fr 2fr', gap: 20 }}>
        <CardPanel>
          <SectionHeader title="Alert Queue" subtitle="AI-prioritized by risk score" actions={
            <div style={{ display: 'flex', gap: 6 }}>
              <ActionBtn small active>All</ActionBtn>
              <ActionBtn small accent={COLORS.red}>Critical</ActionBtn>
              <ActionBtn small accent={COLORS.orange}>High</ActionBtn>
            </div>
          } />
          {ALERTS.map((a, i) => {
            const ss = STATUS_STYLES[a.status] || STATUS_STYLES.new;
            return (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '60px 1fr 90px 80px 90px 100px',
                alignItems: 'center', gap: 12, padding: '12px 16px',
                borderBottom: `1px solid ${COLORS.border}08`, borderLeft: `3px solid ${SEVERITY[a.severity].color}`,
                background: i === 0 ? `${COLORS.red}08` : 'transparent',
                marginBottom: 2, borderRadius: 4,
              }}>
                <span style={{ fontSize: 10, color: COLORS.cyan, fontFamily: "'JetBrains Mono', monospace" }}>{a.id}</span>
                <div>
                  <div style={{ fontSize: 12, color: COLORS.text, fontWeight: 600 }}>{a.title}</div>
                  <div style={{ fontSize: 10, color: COLORS.textDim, marginTop: 2 }}>{a.source} · {a.host} · {a.user}</div>
                </div>
                <Badge severity={a.severity} />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: a.score > 80 ? COLORS.red : a.score > 60 ? COLORS.orange : COLORS.yellow, fontFamily: "'JetBrains Mono', monospace" }}>{a.score}</div>
                  <div style={{ fontSize: 8, color: COLORS.textDim, textTransform: 'uppercase' }}>Risk Score</div>
                </div>
                <span style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "'JetBrains Mono', monospace" }}>{a.time}</span>
                <span style={{
                  fontSize: 10, padding: '3px 8px', borderRadius: 3, textAlign: 'center',
                  fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, textTransform: 'uppercase',
                  color: ss.color, background: ss.bg,
                }}>{a.status}</span>
              </div>
            );
          })}
        </CardPanel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <CardPanel>
            <SectionHeader title="AI Triage Reasoning" subtitle="Alert ALT-4821" />
            <div style={{ fontSize: 11, color: COLORS.text, lineHeight: 1.8, fontFamily: "'JetBrains Mono', monospace" }}>
              <div style={{ color: COLORS.cyan, marginBottom: 8 }}>{'>'} ANALYZING ALT-4821...</div>
              <div>• C2 IP 185.220.101.x in TI feed (APT29)</div>
              <div>• Host WRK-045 had prior SIGMA-001 hit</div>
              <div>• User j.smith: 3 alerts in 10min window</div>
              <div>• <span style={{ color: COLORS.red }}>Bead correlation: Attack chain forming</span></div>
              <div style={{ marginTop: 8, padding: 8, background: `${COLORS.red}11`, borderRadius: 4, border: `1px solid ${COLORS.red}33` }}>
                <span style={{ color: COLORS.red, fontWeight: 700 }}>VERDICT: ESCALATE</span><br />
                Confidence: 96% · Linked to INC-2847
              </div>
            </div>
          </CardPanel>

          <CardPanel>
            <SectionHeader title="Triage Distribution" />
            {[
              { label: 'Auto-Escalated', pct: 18, color: COLORS.red },
              { label: 'Auto-Dismissed', pct: 52, color: COLORS.green },
              { label: 'Needs Review', pct: 22, color: COLORS.orange },
              { label: 'Investigating', pct: 8, color: COLORS.cyan },
            ].map((d, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: COLORS.textDim }}>{d.label}</span>
                  <span style={{ fontSize: 11, color: d.color, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{d.pct}%</span>
                </div>
                <ProgressBar value={d.pct} color={d.color} />
              </div>
            ))}
          </CardPanel>
        </div>
      </div>
    </div>
  );
}
