import { COLORS } from '../../utils/theme';
import { MetricCard, CardPanel, SectionHeader, StatusDot, ProgressBar, Terminal } from '../shared';

const AGENTS_STATUS = [
  { name: 'Detection', status: 'active', tasks: 8, cpu: 34, mem: 52, msgs: 142 },
  { name: 'Triage', status: 'active', tasks: 5, cpu: 28, mem: 41, msgs: 89 },
  { name: 'Threat Intel', status: 'active', tasks: 3, cpu: 18, mem: 67, msgs: 56 },
  { name: 'Investigation', status: 'active', tasks: 4, cpu: 62, mem: 78, msgs: 201 },
  { name: 'Response', status: 'active', tasks: 6, cpu: 45, mem: 55, msgs: 167 },
  { name: 'Hunting', status: 'active', tasks: 2, cpu: 71, mem: 82, msgs: 34 },
  { name: 'Forensics', status: 'active', tasks: 3, cpu: 58, mem: 89, msgs: 78 },
  { name: 'Compliance', status: 'active', tasks: 1, cpu: 12, mem: 31, msgs: 23 },
  { name: 'Orchestrator', status: 'active', tasks: 2, cpu: 22, mem: 45, msgs: 847 },
];

const WORKFLOWS = [
  { name: 'INC-2847 Full Response Chain', agents: ['Detection', 'Triage', 'Investigation', 'Response', 'Forensics'], progress: 65 },
  { name: 'Scheduled Threat Hunt #31', agents: ['Hunting', 'Threat Intel', 'Detection'], progress: 45 },
  { name: 'Compliance Audit Prep', agents: ['Compliance', 'Orchestrator'], progress: 88 },
];

const SLM_MODELS = [
  { name: 'SOC-SLM-Triage-v3', params: '3B', accuracy: 94.2, latency: '8ms', status: 'active' },
  { name: 'SOC-SLM-ThreatClassifier-v2', params: '1.5B', accuracy: 91.8, latency: '5ms', status: 'active' },
  { name: 'SOC-SLM-ResponsePlanner-v3', params: '7B', accuracy: 96.1, latency: '18ms', status: 'active' },
  { name: 'SOC-SLM-HuntQuery-v1', params: '3B', accuracy: 88.4, latency: '12ms', status: 'active' },
];

export default function OrchestratorAgent() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard label="Agents Online" value="9/9" accent={COLORS.green} icon="🤖" />
        <MetricCard label="Tasks Running" value="34" accent={COLORS.cyan} icon="⚡" />
        <MetricCard label="Messages / min" value="847" sub="Inter-agent comms" accent={COLORS.purple} icon="💬" />
        <MetricCard label="SLM Inference" value="12ms" sub="Avg latency" accent={COLORS.yellow} icon="🧠" />
        <MetricCard label="Platform Uptime" value="99.97%" accent={COLORS.green} icon="🟢" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 20 }}>
        {/* Agent Mesh */}
        <CardPanel glow>
          <SectionHeader title="Agent Mesh Network" subtitle="Real-time agent status and inter-agent communication" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {AGENTS_STATUS.map((a, i) => (
              <div key={i} style={{
                padding: 14, background: COLORS.bgDeep, borderRadius: 6,
                border: `1px solid ${a.name === 'Orchestrator' ? COLORS.cyan : COLORS.border}`,
                boxShadow: a.name === 'Orchestrator' ? `0 0 15px ${COLORS.cyan}22` : 'none',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.text }}>{a.name}</span>
                  <StatusDot status={a.status} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}>
                  <div><span style={{ color: COLORS.textDim }}>Tasks:</span> <span style={{ color: COLORS.cyan }}>{a.tasks}</span></div>
                  <div><span style={{ color: COLORS.textDim }}>Msgs:</span> <span style={{ color: COLORS.purple }}>{a.msgs}</span></div>
                  <div><span style={{ color: COLORS.textDim }}>CPU:</span> <span style={{ color: a.cpu > 60 ? COLORS.orange : COLORS.green }}>{a.cpu}%</span></div>
                  <div><span style={{ color: COLORS.textDim }}>MEM:</span> <span style={{ color: a.mem > 80 ? COLORS.orange : COLORS.green }}>{a.mem}%</span></div>
                </div>
                <div style={{ marginTop: 8 }}>
                  <ProgressBar value={a.cpu} color={a.cpu > 60 ? COLORS.orange : COLORS.green} height={2} />
                </div>
              </div>
            ))}
          </div>
        </CardPanel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Workflows */}
          <CardPanel>
            <SectionHeader title="Workflow Orchestration" subtitle="Active multi-agent workflows" />
            {WORKFLOWS.map((w, i) => (
              <div key={i} style={{ padding: 12, border: `1px solid ${COLORS.border}`, borderRadius: 6, marginBottom: 8 }}>
                <div style={{ fontSize: 12, color: COLORS.text, fontWeight: 600, marginBottom: 4 }}>{w.name}</div>
                <div style={{ display: 'flex', gap: 4, marginBottom: 8, flexWrap: 'wrap' }}>
                  {w.agents.map((a, j) => (
                    <span key={j} style={{ fontSize: 9, padding: '2px 6px', background: `${COLORS.cyan}15`, border: `1px solid ${COLORS.cyan}33`, borderRadius: 2, color: COLORS.cyan, fontFamily: "'JetBrains Mono', monospace" }}>{a}</span>
                  ))}
                </div>
                <ProgressBar value={w.progress} color={COLORS.cyan} height={3} />
                <div style={{ fontSize: 9, color: COLORS.textDim, marginTop: 4, textAlign: 'right' }}>{w.progress}%</div>
              </div>
            ))}
          </CardPanel>

          {/* SLM Models */}
          <CardPanel>
            <SectionHeader title="SLM Model Status" subtitle="Custom security language models" />
            {SLM_MODELS.map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 3 ? `1px solid ${COLORS.border}08` : 'none' }}>
                <div>
                  <div style={{ fontSize: 11, color: COLORS.text, fontWeight: 600 }}>{m.name}</div>
                  <div style={{ fontSize: 9, color: COLORS.textDim }}>{m.params} params · {m.latency} avg</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.green, fontFamily: "'JetBrains Mono', monospace" }}>{m.accuracy}%</div>
                  <StatusDot status={m.status} />
                </div>
              </div>
            ))}
          </CardPanel>

          {/* Event Bus */}
          <CardPanel>
            <SectionHeader title="System Event Bus" />
            <Terminal title="ORCHESTRATOR LOG" lines={[
              <span key="1" style={{ color: COLORS.cyan }}>14:23:01 [ORCH] Dispatching ALT-4821 → Triage Agent</span>,
              <span key="2" style={{ color: COLORS.green }}>14:23:02 [TRIAGE] Verdict: ESCALATE (score: 96)</span>,
              <span key="3" style={{ color: COLORS.cyan }}>14:23:02 [ORCH] Creating INC-2847, routing to Investigation</span>,
              <span key="4" style={{ color: COLORS.purple }}>14:23:03 [INVEST] Bead chain correlation started</span>,
              <span key="5" style={{ color: COLORS.cyan }}>14:23:03 [ORCH] Parallel: TI enrichment + Response prep</span>,
              <span key="6" style={{ color: COLORS.red }}>14:23:04 [RESP] Playbook "Contain C2" auto-triggered</span>,
              <span key="7" style={{ color: COLORS.green }}>14:23:05 [RESP] Step 1/6: Firewall block ✓</span>,
              <span key="8" style={{ color: COLORS.purple }}>14:23:06 [FORENSICS] Evidence collection initiated</span>,
            ]} />
          </CardPanel>
        </div>
      </div>
    </div>
  );
}
