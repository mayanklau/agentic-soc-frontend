import { COLORS, SEVERITY } from '../../utils/theme';
import { MetricCard, CardPanel, SectionHeader, ActionBtn, Badge, ProgressBar } from '../shared';

const CASES = [
  { id: 'INC-2847', title: 'Multi-stage attack on WRK-045', severity: 'critical', phase: 'Evidence Collection', progress: 65, analyst: 'AI + Tier-3' },
  { id: 'INC-2845', title: 'Brute force → credential theft chain', severity: 'high', phase: 'Root Cause Analysis', progress: 82, analyst: 'AI Agent' },
  { id: 'INC-2842', title: 'Insider data exfiltration attempt', severity: 'high', phase: 'Impact Assessment', progress: 45, analyst: 'AI + Tier-2' },
  { id: 'INC-2839', title: 'Anomalous lateral movement cluster', severity: 'medium', phase: 'Scope Analysis', progress: 30, analyst: 'AI Agent' },
];

const BEAD_CHAIN = [
  { label: 'Phishing Email', time: '14:05', color: COLORS.orange, detail: 'j.smith@corp.com', mitre: 'T1566' },
  { label: 'Payload Download', time: '14:08', color: COLORS.orange, detail: 'pwsh.exe → stage1.dll', mitre: 'T1059' },
  { label: 'Credential Dump', time: '14:12', color: COLORS.red, detail: 'mimikatz → LSASS', mitre: 'T1003' },
  { label: 'Lateral Movement', time: '14:18', color: COLORS.red, detail: 'WMI → DC-001', mitre: 'T1021' },
  { label: 'C2 Beacon', time: '14:23', color: COLORS.red, detail: '185.220.101.34:443', mitre: 'T1071' },
];

const EVIDENCE = [
  { type: 'PCAP', name: 'c2_traffic_capture.pcap', size: '14.2 MB' },
  { type: 'LOG', name: 'sysmon_wrk045_events.evtx', size: '8.7 MB' },
  { type: 'DUMP', name: 'lsass_memory_dump.dmp', size: '234 MB' },
  { type: 'HASH', name: 'stage1_payload_analysis.json', size: '42 KB' },
];

export default function InvestigationAgent() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard label="Active Investigations" value="12" accent={COLORS.orange} icon="🔍" />
        <MetricCard label="Avg Investigation Time" value="18m" sub="Target: < 30m" accent={COLORS.cyan} icon="⏱" trend={-25} />
        <MetricCard label="Evidence Collected" value="847" sub="Last 24h" accent={COLORS.green} icon="📁" />
        <MetricCard label="Attack Chains Found" value="3" sub="Active chain correlation" accent={COLORS.red} icon="🔗" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 3fr', gap: 20 }}>
        {/* Cases List */}
        <CardPanel>
          <SectionHeader title="Active Cases" />
          {CASES.map((c, i) => (
            <div key={i} style={{
              padding: 14, border: `1px solid ${COLORS.border}`,
              borderLeft: `3px solid ${SEVERITY[c.severity].color}`,
              borderRadius: 6, marginBottom: 8,
              background: i === 0 ? `${COLORS.red}06` : 'transparent',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 10, color: COLORS.cyan, fontFamily: "'JetBrains Mono', monospace" }}>{c.id}</span>
                <Badge severity={c.severity} />
              </div>
              <div style={{ fontSize: 12, color: COLORS.text, fontWeight: 600, marginBottom: 4 }}>{c.title}</div>
              <div style={{ fontSize: 10, color: COLORS.textDim, marginBottom: 8 }}>{c.phase} · {c.analyst}</div>
              <ProgressBar value={c.progress} color={SEVERITY[c.severity].color} height={3} />
              <div style={{ fontSize: 9, color: COLORS.textDim, marginTop: 4, textAlign: 'right' }}>{c.progress}% complete</div>
            </div>
          ))}
        </CardPanel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Bead Memory Visualization */}
          <CardPanel glow>
            <SectionHeader title="Investigation: INC-2847" subtitle="Multi-stage attack on WRK-045 — Bead Memory Correlation" />
            <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
              {['Entity Graph', 'Timeline', 'Evidence', 'Bead Chain'].map((t, i) => (
                <ActionBtn key={t} small active={i === 3}>{t}</ActionBtn>
              ))}
            </div>

            <div style={{ background: COLORS.bgDeep, borderRadius: 6, padding: 16, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 10, color: COLORS.cyan, fontFamily: "'JetBrains Mono', monospace", marginBottom: 12 }}>
                BEAD MEMORY — ATTACK CHAIN CORRELATION
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 0, overflowX: 'auto', paddingBottom: 8 }}>
                {BEAD_CHAIN.map((b, i, arr) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ textAlign: 'center', minWidth: 100 }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: '50%', margin: '0 auto 6px',
                        background: `${b.color}22`, border: `2px solid ${b.color}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 9, fontWeight: 700, color: b.color,
                        boxShadow: `0 0 15px ${b.color}33`,
                        fontFamily: "'JetBrains Mono', monospace",
                      }}>
                        {b.mitre}
                      </div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: b.color }}>{b.label}</div>
                      <div style={{ fontSize: 9, color: COLORS.textDim, marginTop: 2 }}>{b.time}</div>
                      <div style={{ fontSize: 8, color: COLORS.textDim }}>{b.detail}</div>
                    </div>
                    {i < arr.length - 1 && (
                      <div style={{
                        width: 40, height: 2, marginBottom: 40,
                        background: `linear-gradient(90deg, ${b.color}, ${arr[i + 1].color})`,
                        margin: '0 -4px', marginBottom: 40,
                      }} />
                    )}
                  </div>
                ))}
              </div>
              <div style={{
                marginTop: 12, padding: 8, background: `${COLORS.red}11`, borderRadius: 4,
                border: `1px solid ${COLORS.red}22`, fontSize: 11, color: COLORS.red,
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                ⚠ CHAIN CONFIDENCE: 94% · 5 beads linked · MITRE: T1566→T1059→T1003→T1021→T1071
              </div>
            </div>
          </CardPanel>

          {/* Evidence */}
          <CardPanel>
            <SectionHeader title="Evidence Artifacts" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {EVIDENCE.map((e, i) => (
                <div key={i} style={{
                  padding: 10, background: COLORS.bgDeep, borderRadius: 4,
                  border: `1px solid ${COLORS.border}`,
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 4, background: `${COLORS.purple}22`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9, fontWeight: 700, color: COLORS.purple,
                    fontFamily: "'JetBrains Mono', monospace",
                  }}>{e.type}</div>
                  <div>
                    <div style={{ fontSize: 11, color: COLORS.text }}>{e.name}</div>
                    <div style={{ fontSize: 9, color: COLORS.textDim }}>{e.size}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardPanel>
        </div>
      </div>
    </div>
  );
}
