import { useState } from 'react';
import { COLORS, SEVERITY } from '../../utils/theme';
import { MetricCard, CardPanel, SectionHeader, ActionBtn, Badge, Table, Terminal, StatusDot } from '../shared';

const RULES = [
  { id: 'SIGMA-001', name: 'Suspicious PowerShell Download', type: 'sigma', status: 'active', hits: 142, lastHit: '2m ago', severity: 'high' },
  { id: 'YARA-003', name: 'Cobalt Strike Beacon Pattern', type: 'yara', status: 'active', hits: 23, lastHit: '18m ago', severity: 'critical' },
  { id: 'KQL-012', name: 'Lateral Movement via WMI', type: 'kql', status: 'active', hits: 67, lastHit: '5m ago', severity: 'high' },
  { id: 'ML-007', name: 'Anomalous DNS Exfiltration', type: 'ml', status: 'active', hits: 8, lastHit: '1h ago', severity: 'medium' },
  { id: 'SIGMA-014', name: 'Mimikatz Execution Detected', type: 'sigma', status: 'active', hits: 31, lastHit: '12m ago', severity: 'critical' },
  { id: 'YARA-009', name: 'Ransomware File Encryption', type: 'yara', status: 'testing', hits: 0, lastHit: '—', severity: 'critical' },
  { id: 'ML-011', name: 'User Behavior Anomaly', type: 'ml', status: 'active', hits: 234, lastHit: '30s ago', severity: 'low' },
];

const MITRE_TACTICS = [
  { name: 'Initial Access', coverage: 78 },
  { name: 'Execution', coverage: 92 },
  { name: 'Persistence', coverage: 65 },
  { name: 'Priv Esc', coverage: 71 },
  { name: 'Defense Evasion', coverage: 88 },
  { name: 'Credential Access', coverage: 84 },
  { name: 'Discovery', coverage: 56 },
  { name: 'Lat Movement', coverage: 73 },
  { name: 'Collection', coverage: 42 },
  { name: 'C2', coverage: 91 },
  { name: 'Exfiltration', coverage: 68 },
  { name: 'Impact', coverage: 77 },
];

export default function DetectionAgent() {
  const [ruleTab, setRuleTab] = useState('all');
  const filteredRules = RULES.filter(r => ruleTab === 'all' || r.type === ruleTab);

  return (
    <div>
      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard label="Active Rules" value="847" sub="Sigma: 312 | YARA: 198 | KQL: 204 | ML: 133" accent={COLORS.cyan} icon="📡" trend={12} />
        <MetricCard label="Detections / 24h" value="3,847" sub="↑ 18% from baseline" accent={COLORS.green} icon="🎯" trend={18} />
        <MetricCard label="False Positive Rate" value="4.2%" sub="Target: < 5%" accent={COLORS.yellow} icon="📉" trend={-8} />
        <MetricCard label="MTTD" value="1.8s" sub="Mean Time to Detect" accent={COLORS.purple} icon="⚡" trend={-15} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        {/* Rules Engine */}
        <CardPanel>
          <SectionHeader title="Detection Rules Engine" subtitle="Multi-format rule management" actions={<ActionBtn accent={COLORS.green}>+ New Rule</ActionBtn>} />
          <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
            {[
              { id: 'all', l: 'All' }, { id: 'sigma', l: 'Sigma' }, { id: 'yara', l: 'YARA' },
              { id: 'kql', l: 'KQL' }, { id: 'ml', l: 'ML Models' },
            ].map(t => (
              <ActionBtn key={t.id} small active={ruleTab === t.id} onClick={() => setRuleTab(t.id)}>{t.l}</ActionBtn>
            ))}
          </div>
          <Table
            columns={[
              { label: 'Rule ID', render: r => <span style={{ color: COLORS.cyan }}>{r.id}</span> },
              { label: 'Name', key: 'name' },
              { label: 'Status', render: r => <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><StatusDot status={r.status === 'active' ? 'active' : 'warning'} />{r.status}</span> },
              { label: 'Severity', render: r => <Badge severity={r.severity} /> },
              { label: 'Hits', render: r => <span style={{ color: COLORS.green, fontWeight: 700 }}>{r.hits}</span> },
              { label: 'Last Hit', key: 'lastHit' },
            ]}
            rows={filteredRules}
          />
        </CardPanel>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Live Feed */}
          <CardPanel>
            <SectionHeader title="Real-Time Detection Feed" />
            <Terminal title="DETECTION STREAM" lines={[
              <span key="1"><span style={{ color: COLORS.red }}>●</span> [14:23:01] SIGMA-001 triggered — src: 10.0.3.45 → pwsh.exe download</span>,
              <span key="2"><span style={{ color: COLORS.orange }}>●</span> [14:22:58] KQL-012 triggered — WMI lateral movement detected</span>,
              <span key="3"><span style={{ color: COLORS.red }}>●</span> [14:22:45] YARA-003 triggered — Beacon pattern in memory dump</span>,
              <span key="4"><span style={{ color: COLORS.yellow }}>●</span> [14:22:30] ML-007 triggered — DNS tunnel anomaly score: 0.94</span>,
              <span key="5"><span style={{ color: COLORS.cyan }}>●</span> [14:22:12] ML-011 triggered — Off-hours login from new geo</span>,
              <span key="6"><span style={{ color: COLORS.red }}>●</span> [14:21:55] SIGMA-014 triggered — mimikatz.exe hash match</span>,
              <span key="7" style={{ color: COLORS.textDim }}>  └─ Correlated with YARA-003 — same host 10.0.3.45</span>,
            ]} />
          </CardPanel>

          {/* MITRE Coverage */}
          <CardPanel>
            <SectionHeader title="Rule Coverage Map" subtitle="MITRE ATT&CK Coverage" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4 }}>
              {MITRE_TACTICS.map((t) => {
                const c = t.coverage > 80 ? COLORS.green : t.coverage > 60 ? COLORS.yellow : COLORS.red;
                return (
                  <div key={t.name} style={{ textAlign: 'center', padding: 6 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 4, margin: '0 auto 4px',
                      background: `${c}22`, border: `1px solid ${c}44`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 700, color: c, fontFamily: "'JetBrains Mono', monospace",
                    }}>
                      {t.coverage}%
                    </div>
                    <div style={{ fontSize: 8, color: COLORS.textDim, lineHeight: 1.2 }}>{t.name}</div>
                  </div>
                );
              })}
            </div>
          </CardPanel>
        </div>
      </div>
    </div>
  );
}
