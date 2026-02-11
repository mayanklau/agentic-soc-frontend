# Agentic SOC v3 — Frontend

Production-grade frontend dashboards for the Agentic SOC Platform v3, featuring dedicated interfaces for all 9 AI agents.

![Agentic SOC Dashboard](docs/screenshot.png)

## Agent Dashboards

| Agent | Purpose | Key Features |
|-------|---------|--------------|
| **Detection** | Multi-format rule engine | Sigma/YARA/KQL/ML rule management, real-time detection stream, MITRE ATT&CK coverage heatmap |
| **Triage** | AI alert prioritization | Risk-scored alert queue, AI reasoning panel, Bead Memory correlation, auto-dismiss analytics |
| **Threat Intel** | IOC management | STIX/MISP/custom feed integration, threat actor profiles, campaign tracking, enrichment pipeline |
| **Investigation** | Attack chain correlation | Bead Memory visualization, case management, evidence collection, entity graph |
| **Response** | Automated playbooks | Step-by-step execution, approval workflows, rollback support, playbook library |
| **Hunting** | Proactive threat hunting | Hypothesis-driven campaigns, query workspace, MITRE hunt coverage map |
| **Forensics** | Deep analysis | Millisecond forensic timeline, disk/memory analysis, malware reports, chain of custody |
| **Compliance** | Multi-framework monitoring | NIST/ISO/SOC2/PCI/HIPAA/GDPR scorecards, findings tracker, automated checks |
| **Orchestrator** | Agent coordination | Agent mesh network, multi-agent workflows, SLM model status, system event bus |

## Tech Stack

- **React 18** with functional components and hooks
- **Vite** for fast builds and HMR
- **Tailwind CSS** for utility classes
- **Recharts** for data visualization
- **Framer Motion** for animations
- **Lucide React** for icons

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Docker

```bash
# Build image
docker build -t agentic-soc-frontend .

# Run container
docker run -p 3000:80 agentic-soc-frontend
```

## Project Structure

```
src/
├── components/
│   ├── agents/              # Individual agent dashboards
│   │   ├── DetectionAgent.jsx
│   │   ├── TriageAgent.jsx
│   │   ├── ThreatIntelAgent.jsx
│   │   ├── InvestigationAgent.jsx
│   │   ├── ResponseAgent.jsx
│   │   ├── HuntingAgent.jsx
│   │   ├── ForensicsAgent.jsx
│   │   ├── ComplianceAgent.jsx
│   │   ├── OrchestratorAgent.jsx
│   │   └── index.js
│   └── shared/              # Reusable UI components
│       └── index.jsx        # Badge, MetricCard, Terminal, Table, etc.
├── styles/
│   └── globals.css          # Tailwind + custom animations
├── utils/
│   └── theme.js             # Colors, severity defs, utilities
├── App.jsx                  # Main shell with agent navigation
└── main.jsx                 # Entry point
```

## Integration with Backend

The frontend proxies API calls to the FastAPI backend:

- `GET /api/agents/` — Agent status and metrics
- `WS /ws/events` — Real-time event streaming
- `GET /api/alerts/` — Alert queue data
- `GET /api/incidents/` — Investigation data
- `POST /api/playbooks/{id}/execute` — Trigger playbooks

Configure the backend URL in `vite.config.js` proxy settings.

## Design System

The UI uses a cyberpunk command-center aesthetic:

- **Typography**: JetBrains Mono (data/code) + Space Grotesk (headings)
- **Colors**: Dark background (#0a0e17) with cyan/green/red accent system
- **Components**: Severity badges, metric cards, terminal emulators, progress bars, timeline views
- **Animations**: Pulse indicators for live data, scan lines, fade-in transitions

## License

Part of the Agentic SOC Platform v3. See main repository for license.
