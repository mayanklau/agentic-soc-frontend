import { COLORS, SEVERITY } from '../../utils/theme';
import { MetricCard, CardPanel, SectionHeader, ActionBtn, ProgressBar, Terminal } from '../shared';

const HUNTS = [
  { id: 'HNT-031', hypothesis: 'APT29 may have established persistence via scheduled tasks', status: 'active', technique: 'T1053.005', findings: 2, progress: 60, priority: 'critical' },
  { id: 'HNT-030', hypothesis: 'Living-off-the-land binaries being used for lateral movement', status: 'active', technique: 'T1218', findings: 1, progress: 45, priority: 'high' },
  { id: 'HNT-029', hypothesis: 'DNS tunneling for data exfiltration in financial dept', status: 'active', technique: 'T1071.004', findings: 0, progress: 80, priority: 'high' },
  { id: 'HNT-028', hypothesis: 'Compromised service accounts accessing sensitive shares', status: 'complete', technique: 'T1078', findings: 3, progress: 100, priority: 'medium' },
  { id: 'HNT-027', hypothesis: 'Cloud credential theft via token manipulation', status: 'active', technique: 'T1528', findings: 0, progress: 25, priority: 'high' },
];

const MITRE_MAP = [
  { id: 'T1053', name: 'Sched Tasks', hunted: true, found: true },
  { id: 'T1218', name: 'LOLBins', hunted: true, found: true },
  { id: 'T1071', name: 'App Proto', hunted: true, found: false },
  { id: 'T1078', name: 'Valid Accts', hunted: true, found: true },
  { id: 'T1528', name: 'Token Theft', hunted: true, found: false },
  { id: 'T1055', name: 'Proc Inject', hunted: false, found: false },
  { id: 'T1036', name: 'Masquerade', hunted: false, found: false },
  { id: 'T1105', name: 'Remote Copy', hunted: false, found: false },
];

export default function HuntingAgent() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard label="Active Hunts" value="8" accent={COLORS.purple} icon="🎯" />
        <MetricCard label="Hypotheses Tested" value="47" sub="Last 7 days" accent={COLORS.cyan} icon="🧪" />
        <MetricCard label="Threats Discovered" value="5" sub="Not detected by rules" accent={COLORS.red} icon="⚠" trend={150} />
        <MetricCard label="Hunt Coverage" value="72%" sub="Environment coverage" accent={COLORS.green} icon="📍" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <CardPanel>
          <SectionHeader title="Hunt Missions" subtitle="Proactive threat hunting campaigns" actions={<ActionBtn accent={COLORS.purple}>+ New Hunt</ActionBtn>} />
          {HUNTS.map((h, i) => (
            <div key={i} style={{
              padding: 14, border: `1px solid ${COLORS.border}`,
              borderLeft: `3px solid ${SEVERITY[h.priority].color}`,
              borderRadius: 6, marginBottom: 8,
              background: h.findings > 0 ? `${COLORS.red}06` : 'transparent',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 10, color: COLORS.purple, fontFamily: "'JetBrains Mono', monospace" }}>{h.id} · {h.technique}</span>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  {h.findings > 0 && <span style={{ fontSize: 10, color: COLORS.red, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>🔴 {h.findings} findings</span>}
                  <span style={{
                    fontSize: 9, padding: '2px 8px', borderRadius: 3,
                    color: h.status === 'complete' ? COLORS.green : COLORS.cyan,
                    background: h.status === 'complete' ? `${COLORS.green}22` : `${COLORS.cyan}22`,
                    fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase',
                  }}>{h.status}</span>
                </div>
              </div>
              <div style={{ fontSize: 12, color: COLORS.text, marginBottom: 8 }}>{h.hypothesis}</div>
              <ProgressBar value={h.progress} color={SEVERITY[h.priority].color} height={3} />
            </div>
          ))}
        </CardPanel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <CardPanel>
            <SectionHeader title="Hunt Query Workspace" subtitle="Interactive threat hunting queries" />
            <Terminal title="HUNT QUERY — HNT-031" lines={[
              <span key="1" style={{ color: COLORS.textDim }}>-- Searching for APT29 scheduled task persistence --</span>,
              <span key="2" style={{ color: COLORS.cyan }}>QUERY: schtasks /query /fo CSV | findstr /i "update"</span>,
              <span key="3" style={{ color: COLORS.textDim }}>SCOPE: All domain-joined endpoints (2,847)</span>,
              <span key="4" style={{ color: COLORS.textDim }}>TIME RANGE: Last 30 days</span>,
              '',
              <span key="5" style={{ color: COLORS.yellow }}>⚠ FINDING: 2 suspicious scheduled tasks</span>,
              <span key="6" style={{ color: COLORS.text }}>  WRK-045: "WindowsUpdate-Check" → C:\\ProgramData\\svc.exe</span>,
              <span key="7" style={{ color: COLORS.text }}>  SRV-012: "SystemHealthCheck" → powershell -enc [base64]</span>,
              '',
              <span key="8" style={{ color: COLORS.red }}>RISK: HIGH — Tasks match known APT29 persistence TTPs</span>,
              <span key="9" style={{ color: COLORS.green }}>→ Escalated to Investigation Agent as INC-2847</span>,
            ]} />
          </CardPanel>

          <CardPanel>
            <SectionHeader title="MITRE ATT&CK Hunt Map" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
              {MITRE_MAP.map((t) => (
                <div key={t.id} style={{
                  padding: 8, borderRadius: 4, textAlign: 'center',
                  background: t.found ? `${COLORS.red}22` : t.hunted ? `${COLORS.green}11` : `${COLORS.textDim}11`,
                  border: `1px solid ${t.found ? COLORS.red : t.hunted ? COLORS.green : COLORS.textDim}33`,
                }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: t.found ? COLORS.red : t.hunted ? COLORS.green : COLORS.textDim, fontFamily: "'JetBrains Mono', monospace" }}>{t.id}</div>
                  <div style={{ fontSize: 8, color: COLORS.textDim, marginTop: 2 }}>{t.name}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 9, color: COLORS.textDim }}>
              <span><span style={{ color: COLORS.red }}>●</span> Threat Found</span>
              <span><span style={{ color: COLORS.green }}>●</span> Hunted (Clear)</span>
              <span><span style={{ color: COLORS.textDim }}>●</span> Not Yet Hunted</span>
            </div>
          </CardPanel>
        </div>
      </div>
    </div>
  );
}
