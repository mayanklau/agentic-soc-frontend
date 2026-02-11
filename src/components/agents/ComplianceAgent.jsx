import { COLORS } from '../../utils/theme';
import { MetricCard, CardPanel, SectionHeader, Badge, ProgressBar, Terminal } from '../shared';

const FRAMEWORKS = [
  { name: 'NIST CSF 2.0', score: 91, controls: 108, passing: 98, failing: 10 },
  { name: 'ISO 27001', score: 88, controls: 114, passing: 100, failing: 14 },
  { name: 'SOC 2 Type II', score: 85, controls: 64, passing: 54, failing: 10 },
  { name: 'PCI DSS 4.0', score: 92, controls: 78, passing: 72, failing: 6 },
  { name: 'HIPAA', score: 79, controls: 54, passing: 43, failing: 11 },
  { name: 'GDPR', score: 84, controls: 42, passing: 35, failing: 7 },
];

const FINDINGS = [
  { finding: 'MFA not enforced on admin accounts', framework: 'SOC 2', severity: 'critical', age: '5d' },
  { finding: 'Log retention below 1-year requirement', framework: 'PCI DSS', severity: 'high', age: '12d' },
  { finding: 'Missing encryption at rest for PII', framework: 'GDPR', severity: 'high', age: '8d' },
  { finding: 'Incomplete access reviews for Q4', framework: 'ISO 27001', severity: 'medium', age: '18d' },
];

export default function ComplianceAgent() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard label="Compliance Score" value="87%" sub="↑ 3% from last audit" accent={COLORS.green} icon="📋" trend={3} />
        <MetricCard label="Frameworks Active" value="6" sub="NIST, ISO, SOC2, PCI, HIPAA, GDPR" accent={COLORS.cyan} icon="🏛" />
        <MetricCard label="Open Findings" value="14" accent={COLORS.orange} icon="⚠" />
        <MetricCard label="Next Audit" value="18d" sub="SOC 2 Type II — Mar 1" accent={COLORS.purple} icon="📅" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <CardPanel>
          <SectionHeader title="Compliance Framework Status" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            {FRAMEWORKS.map((f, i) => {
              const c = f.score > 90 ? COLORS.green : f.score > 80 ? COLORS.yellow : COLORS.orange;
              return (
                <div key={i} style={{ padding: 16, background: COLORS.bgDeep, borderRadius: 6, border: `1px solid ${COLORS.border}`, borderTop: `2px solid ${c}` }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>{f.name}</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: c, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 }}>{f.score}%</div>
                  <ProgressBar value={f.score} color={c} height={6} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}>
                    <span style={{ color: COLORS.green }}>✓ {f.passing}</span>
                    <span style={{ color: COLORS.red }}>✗ {f.failing}</span>
                    <span style={{ color: COLORS.textDim }}>/ {f.controls}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardPanel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <CardPanel>
            <SectionHeader title="Compliance Findings" subtitle="Open issues requiring remediation" />
            {FINDINGS.map((f, i) => (
              <div key={i} style={{ padding: 10, border: `1px solid ${COLORS.border}`, borderLeft: `3px solid ${f.severity === 'critical' ? COLORS.red : f.severity === 'high' ? COLORS.orange : COLORS.yellow}`, borderRadius: 4, marginBottom: 6 }}>
                <div style={{ fontSize: 11, color: COLORS.text, fontWeight: 600, marginBottom: 4 }}>{f.finding}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 9, color: COLORS.cyan, fontFamily: "'JetBrains Mono', monospace" }}>{f.framework}</span>
                  <Badge severity={f.severity} />
                  <span style={{ fontSize: 9, color: COLORS.textDim }}>{f.age} old</span>
                </div>
              </div>
            ))}
          </CardPanel>

          <CardPanel>
            <SectionHeader title="Automated Compliance Checks" />
            <Terminal title="COMPLIANCE SCAN" lines={[
              <span key="1" style={{ color: COLORS.green }}>✓ Password policy enforcement — PASS</span>,
              <span key="2" style={{ color: COLORS.green }}>✓ Network segmentation verified — PASS</span>,
              <span key="3" style={{ color: COLORS.red }}>✗ MFA on privileged accounts — FAIL</span>,
              <span key="4" style={{ color: COLORS.green }}>✓ Endpoint protection coverage — PASS</span>,
              <span key="5" style={{ color: COLORS.yellow }}>⚠ Log retention check — WARNING (11mo)</span>,
              <span key="6" style={{ color: COLORS.green }}>✓ Vulnerability scan schedule — PASS</span>,
              <span key="7" style={{ color: COLORS.textDim }}>─── 42/48 checks passing (87.5%) ───</span>,
            ]} />
          </CardPanel>
        </div>
      </div>
    </div>
  );
}
