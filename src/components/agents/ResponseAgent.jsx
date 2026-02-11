import { COLORS } from '../../utils/theme';
import { MetricCard, CardPanel, SectionHeader, ActionBtn, Badge, Terminal, Timeline } from '../shared';

const PLAYBOOK_STEPS = [
  { step: 'Block C2 IP at Firewall', status: 'complete', time: '0.3s', detail: '185.220.101.34 blocked on all egress rules' },
  { step: 'Isolate Host WRK-045', status: 'complete', time: '1.2s', detail: 'EDR network isolation enforced' },
  { step: 'Revoke User Credentials', status: 'complete', time: '0.8s', detail: 'j.smith AD account disabled, tokens revoked' },
  { step: 'Quarantine Malicious Files', status: 'running', time: '2.1s', detail: 'Scanning for stage1.dll variants across estate...' },
  { step: 'Notify SOC Manager', status: 'pending', time: '—', detail: 'Awaiting previous step completion' },
  { step: 'Generate Incident Report', status: 'pending', time: '—', detail: 'Will auto-generate upon completion' },
];

const PLAYBOOKS = [
  { name: 'Contain C2', runs: 47, success: 96, icon: '🛡' },
  { name: 'Ransomware Response', runs: 12, success: 100, icon: '🔒' },
  { name: 'Account Compromise', runs: 89, success: 94, icon: '👤' },
  { name: 'Data Exfiltration', runs: 23, success: 91, icon: '📤' },
  { name: 'Malware Quarantine', runs: 156, success: 98, icon: '🦠' },
  { name: 'Phishing Containment', runs: 234, success: 97, icon: '🎣' },
];

export default function ResponseAgent() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard label="Active Playbooks" value="5" accent={COLORS.red} icon="▶" />
        <MetricCard label="MTTR" value="4.2m" sub="Mean Time to Respond" accent={COLORS.green} icon="⚡" trend={-40} />
        <MetricCard label="Actions Executed" value="342" sub="Last 24h" accent={COLORS.cyan} icon="🔧" />
        <MetricCard label="Pending Approvals" value="2" accent={COLORS.orange} icon="⏳" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Active Playbook */}
          <CardPanel glow>
            <SectionHeader title="Active Playbook: Contain C2 Communication" subtitle="INC-2847 · Auto-triggered by Triage escalation" />
            {PLAYBOOK_STEPS.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, padding: '12px 0', borderBottom: i < 5 ? `1px solid ${COLORS.border}08` : 'none' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                  background: s.status === 'complete' ? `${COLORS.green}22` : s.status === 'running' ? `${COLORS.cyan}22` : `${COLORS.textDim}11`,
                  border: `2px solid ${s.status === 'complete' ? COLORS.green : s.status === 'running' ? COLORS.cyan : COLORS.textDim}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, color: s.status === 'complete' ? COLORS.green : s.status === 'running' ? COLORS.cyan : COLORS.textDim,
                  animation: s.status === 'running' ? 'pulse 1.5s infinite' : 'none',
                }}>
                  {s.status === 'complete' ? '✓' : s.status === 'running' ? '◉' : (i + 1)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: COLORS.text, fontWeight: 600 }}>{s.step}</span>
                    <span style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "'JetBrains Mono', monospace" }}>{s.time}</span>
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>{s.detail}</div>
                </div>
              </div>
            ))}
          </CardPanel>

          {/* Playbook Library */}
          <CardPanel>
            <SectionHeader title="Playbook Library" subtitle="Pre-built automated response playbooks" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              {PLAYBOOKS.map((p, i) => (
                <div key={i} style={{ padding: 12, background: COLORS.bgDeep, borderRadius: 6, border: `1px solid ${COLORS.border}`, cursor: 'pointer' }}>
                  <div style={{ fontSize: 20, marginBottom: 6 }}>{p.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.text, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: COLORS.textDim }}>{p.runs} runs · {p.success}% success</div>
                </div>
              ))}
            </div>
          </CardPanel>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Approval Queue */}
          <CardPanel>
            <SectionHeader title="Approval Queue" />
            {[
              { action: 'Block subnet 10.0.3.0/24', risk: 'high', requester: 'Response Agent', time: '2m ago' },
              { action: 'Disable service account svc-backup', risk: 'medium', requester: 'Investigation Agent', time: '8m ago' },
            ].map((a, i) => (
              <div key={i} style={{ padding: 12, border: `1px solid ${COLORS.border}`, borderRadius: 6, marginBottom: 8, borderLeft: `3px solid ${COLORS.orange}` }}>
                <div style={{ fontSize: 12, color: COLORS.text, fontWeight: 600, marginBottom: 4 }}>{a.action}</div>
                <div style={{ fontSize: 10, color: COLORS.textDim, marginBottom: 8 }}>Requested by {a.requester} · {a.time}</div>
                <Badge severity={a.risk} style={{ marginBottom: 8 }} />
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  <ActionBtn small accent={COLORS.green}>Approve</ActionBtn>
                  <ActionBtn small accent={COLORS.red}>Deny</ActionBtn>
                </div>
              </div>
            ))}
          </CardPanel>

          <CardPanel>
            <SectionHeader title="Rollback History" />
            <Timeline events={[
              { time: '14:20', title: 'Firewall rule rolled back', detail: 'False positive on 10.0.5.12', color: COLORS.yellow },
              { time: '12:45', title: 'User re-enabled', detail: 'm.jones cleared after investigation', color: COLORS.green },
              { time: '09:15', title: 'Quarantine reversed', detail: 'Legitimate file restored from vault', color: COLORS.green },
            ]} />
          </CardPanel>

          <CardPanel>
            <SectionHeader title="Response Log" />
            <Terminal title="RESPONSE LOG" lines={[
              <span key="1" style={{ color: COLORS.green }}>✓ 14:23:05 — IP 185.220.101.34 blocked [0.3s]</span>,
              <span key="2" style={{ color: COLORS.green }}>✓ 14:23:06 — WRK-045 isolated [1.2s]</span>,
              <span key="3" style={{ color: COLORS.green }}>✓ 14:23:07 — j.smith credentials revoked [0.8s]</span>,
              <span key="4" style={{ color: COLORS.cyan }}>◉ 14:23:09 — File quarantine in progress...</span>,
              <span key="5" style={{ color: COLORS.textDim }}>  └─ Scanning 847 endpoints for IOC matches</span>,
            ]} />
          </CardPanel>
        </div>
      </div>
    </div>
  );
}
