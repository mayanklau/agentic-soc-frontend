import { useState, useEffect } from 'react';
import { COLORS, AGENT_DEFS } from './utils/theme';
import { StatusDot, ActionBtn } from './components/shared';
import {
  DetectionAgent, TriageAgent, ThreatIntelAgent, InvestigationAgent,
  ResponseAgent, HuntingAgent, ForensicsAgent, ComplianceAgent, OrchestratorAgent,
} from './components/agents';

const AGENT_COMPONENTS = {
  'detection': DetectionAgent,
  'triage': TriageAgent,
  'threat-intel': ThreatIntelAgent,
  'investigation': InvestigationAgent,
  'response': ResponseAgent,
  'hunting': HuntingAgent,
  'forensics': ForensicsAgent,
  'compliance': ComplianceAgent,
  'orchestrator': OrchestratorAgent,
};

export default function App() {
  const [activeAgent, setActiveAgent] = useState('detection');
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const agent = AGENT_DEFS.find(a => a.id === activeAgent);
  const AgentComponent = AGENT_COMPONENTS[activeAgent];

  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, color: COLORS.text, fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* ─── TOP BAR ─── */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 24px', borderBottom: `1px solid ${COLORS.border}`,
        background: `linear-gradient(180deg, ${COLORS.bgCard}, ${COLORS.bg})`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: `linear-gradient(135deg, ${COLORS.cyan}33, ${COLORS.purple}33)`,
            border: `1px solid ${COLORS.cyan}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, boxShadow: `0 0 20px ${COLORS.cyan}22`,
          }}>⬡</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: 1, color: COLORS.text }}>
              AGENTIC <span style={{ color: COLORS.cyan }}>SOC</span>{' '}
              <span style={{ fontSize: 10, color: COLORS.textDim, fontWeight: 400 }}>v3.0</span>
            </div>
            <div style={{ fontSize: 9, color: COLORS.textDim, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace" }}>
              AI-POWERED SECURITY OPERATIONS CENTER
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <StatusDot status="active" />
            <span style={{ fontSize: 11, color: COLORS.green, fontFamily: "'JetBrains Mono', monospace" }}>ALL SYSTEMS OPERATIONAL</span>
          </div>
          <div style={{ fontSize: 12, color: COLORS.textDim, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1 }}>
            {time.toLocaleTimeString('en-US', { hour12: false })}
          </div>
        </div>
      </header>

      {/* ─── AGENT NAV ─── */}
      <nav style={{
        display: 'flex', gap: 2, padding: '8px 24px',
        borderBottom: `1px solid ${COLORS.border}`, background: COLORS.bgCard, overflowX: 'auto',
      }}>
        {AGENT_DEFS.map(a => (
          <button key={a.id} onClick={() => setActiveAgent(a.id)} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 14px', borderRadius: 4, border: 'none',
            cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap',
            background: activeAgent === a.id ? `${a.accent}15` : 'transparent',
            color: activeAgent === a.id ? a.accent : COLORS.textDim,
            fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
            fontWeight: activeAgent === a.id ? 700 : 400,
            borderBottom: activeAgent === a.id ? `2px solid ${a.accent}` : '2px solid transparent',
          }}>
            <span>{a.icon}</span>
            <span>{a.label}</span>
          </button>
        ))}
      </nav>

      {/* ─── AGENT HEADER ─── */}
      <div style={{ padding: '16px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 24 }}>{agent.icon}</span>
          <div>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: COLORS.text }}>
              {agent.label} <span style={{ color: agent.accent }}>Agent</span>
            </h2>
            <div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>
              <StatusDot status="active" /> ONLINE · {agent.description}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <ActionBtn>Export</ActionBtn>
          <ActionBtn>Configure</ActionBtn>
          <ActionBtn accent={COLORS.green}>Full Screen</ActionBtn>
        </div>
      </div>

      {/* ─── AGENT CONTENT ─── */}
      <main style={{ padding: 24 }}>
        <AgentComponent />
      </main>

      {/* ─── FOOTER ─── */}
      <footer style={{
        padding: '12px 24px', borderTop: `1px solid ${COLORS.border}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 10, color: COLORS.textDim, fontFamily: "'JetBrains Mono', monospace",
      }}>
        <span>AGENTIC SOC v3.0 · BEAD MEMORY · OCSF · 9 AGENTS ACTIVE</span>
        <span>SLM INFERENCE: 12ms · EVENTS/s: 4,847 · MEMORY BEADS: 12,847</span>
      </footer>
    </div>
  );
}
