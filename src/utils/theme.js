// ─── Color Palette ──────────────────────────────────────────────
export const COLORS = {
  bg: '#0a0e17',
  bgCard: '#0d1220',
  bgCardHover: '#111828',
  bgDeep: '#050810',
  border: '#1a2540',
  borderActive: '#00e5ff33',
  cyan: '#00e5ff',
  cyanDim: '#00e5ff66',
  green: '#00ff88',
  greenDim: '#00ff8866',
  red: '#ff3366',
  redDim: '#ff336666',
  orange: '#ff9933',
  orangeDim: '#ff993366',
  yellow: '#ffd700',
  yellowDim: '#ffd70033',
  purple: '#b266ff',
  purpleDim: '#b266ff66',
  text: '#e0e8f0',
  textDim: '#7a8ba8',
  textMuted: '#4a5568',
};

// ─── Severity Definitions ───────────────────────────────────────
export const SEVERITY = {
  critical: { color: COLORS.red, bg: COLORS.redDim, label: 'CRITICAL' },
  high: { color: COLORS.orange, bg: COLORS.orangeDim, label: 'HIGH' },
  medium: { color: COLORS.yellow, bg: COLORS.yellowDim, label: 'MEDIUM' },
  low: { color: COLORS.cyan, bg: COLORS.borderActive, label: 'LOW' },
  info: { color: COLORS.textDim, bg: '#7a8ba833', label: 'INFO' },
};

// ─── Agent Definitions ──────────────────────────────────────────
export const AGENT_DEFS = [
  { id: 'detection', label: 'Detection', icon: '📡', accent: COLORS.cyan, description: 'Multi-format rule engine with real-time correlation' },
  { id: 'triage', label: 'Triage', icon: '📋', accent: COLORS.orange, description: 'AI-powered alert prioritization and classification' },
  { id: 'threat-intel', label: 'Threat Intel', icon: '🔮', accent: COLORS.purple, description: 'IOC management with STIX, MISP, and custom feeds' },
  { id: 'investigation', label: 'Investigation', icon: '🔍', accent: COLORS.yellow, description: 'Bead Memory attack chain correlation and evidence' },
  { id: 'response', label: 'Response', icon: '🛡', accent: COLORS.red, description: 'Automated playbooks with approval workflows' },
  { id: 'hunting', label: 'Hunting', icon: '🎯', accent: COLORS.purple, description: 'Proactive hypothesis-driven threat hunting' },
  { id: 'forensics', label: 'Forensics', icon: '🔬', accent: COLORS.cyan, description: 'Deep analysis with chain of custody' },
  { id: 'compliance', label: 'Compliance', icon: '📜', accent: COLORS.green, description: 'Multi-framework compliance monitoring' },
  { id: 'orchestrator', label: 'Orchestrator', icon: '🤖', accent: COLORS.cyan, description: 'Agent mesh network coordination' },
];

// ─── Utility Functions ──────────────────────────────────────────
export const formatNumber = (num) => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
};

export const getSeverityColor = (severity) => {
  return SEVERITY[severity]?.color || COLORS.textDim;
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'active': return COLORS.green;
    case 'warning': return COLORS.orange;
    case 'error': return COLORS.red;
    default: return COLORS.textDim;
  }
};
