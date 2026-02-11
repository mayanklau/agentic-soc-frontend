import { COLORS } from '../../utils/theme';
import { MetricCard, CardPanel, SectionHeader, Timeline } from '../shared';

export default function ForensicsAgent() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard label="Active Forensics" value="4" accent={COLORS.purple} icon="🔬" />
        <MetricCard label="Artifacts Collected" value="1,247" accent={COLORS.cyan} icon="📦" />
        <MetricCard label="Memory Dumps" value="8" sub="Total: 4.2 GB" accent={COLORS.orange} icon="🧠" />
        <MetricCard label="Chain of Custody" value="100%" sub="All evidence tagged" accent={COLORS.green} icon="🔐" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <CardPanel glow>
          <SectionHeader title="Forensic Analysis: WRK-045" subtitle="Deep dive — malware execution timeline" />
          <Timeline events={[
            { time: '14:05:12.034', title: 'outlook.exe opened malicious attachment', detail: 'invoice_final.docm → Macro execution triggered', color: COLORS.orange },
            { time: '14:05:14.891', title: 'PowerShell child process spawned', detail: 'PID 4892 → pwsh.exe -enc [base64 payload]', color: COLORS.orange },
            { time: '14:08:02.445', title: 'Stage 1 payload downloaded', detail: 'stage1.dll written to C:\\ProgramData\\', color: COLORS.red },
            { time: '14:08:03.112', title: 'DLL loaded via rundll32.exe', detail: 'Process injection into svchost.exe (PID 784)', color: COLORS.red },
            { time: '14:12:44.678', title: 'LSASS memory accessed', detail: 'mimikatz module loaded → credential dump', color: COLORS.red },
            { time: '14:18:12.234', title: 'WMI lateral movement', detail: 'Remote process creation on DC-001', color: COLORS.red },
            { time: '14:23:01.567', title: 'C2 beacon established', detail: 'HTTPS connection to 185.220.101.34:443', color: COLORS.red },
          ]} />
        </CardPanel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <CardPanel>
            <SectionHeader title="Disk & Memory Analysis" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { label: 'Registry Keys Modified', value: '14', icon: '🗝' },
                { label: 'Files Created', value: '7', icon: '📄' },
                { label: 'Processes Spawned', value: '23', icon: '⚙' },
                { label: 'Network Connections', value: '156', icon: '🌐' },
                { label: 'DLLs Loaded', value: '42', icon: '📚' },
                { label: 'Scheduled Tasks', value: '2', icon: '📅' },
              ].map((m, i) => (
                <div key={i} style={{ padding: 10, background: COLORS.bgDeep, borderRadius: 4, border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 18 }}>{m.icon}</span>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.cyan, fontFamily: "'JetBrains Mono', monospace" }}>{m.value}</div>
                    <div style={{ fontSize: 9, color: COLORS.textDim }}>{m.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardPanel>

          <CardPanel>
            <SectionHeader title="Malware Analysis Report" />
            <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 12px' }}>
                <span style={{ color: COLORS.textDim }}>File:</span><span style={{ color: COLORS.text }}>stage1.dll</span>
                <span style={{ color: COLORS.textDim }}>SHA256:</span><span style={{ color: COLORS.cyan, fontSize: 9 }}>a4b3c2d1e5f6...8e1d0</span>
                <span style={{ color: COLORS.textDim }}>Type:</span><span style={{ color: COLORS.text }}>PE32 DLL (x64)</span>
                <span style={{ color: COLORS.textDim }}>Packer:</span><span style={{ color: COLORS.orange }}>Custom UPX variant</span>
                <span style={{ color: COLORS.textDim }}>C2 Protocol:</span><span style={{ color: COLORS.red }}>HTTPS w/ custom cert pinning</span>
                <span style={{ color: COLORS.textDim }}>Family:</span><span style={{ color: COLORS.red }}>Cobalt Strike 4.9</span>
                <span style={{ color: COLORS.textDim }}>VT Score:</span><span style={{ color: COLORS.red }}>58/72 detections</span>
              </div>
            </div>
          </CardPanel>

          <CardPanel>
            <SectionHeader title="Evidence Chain of Custody" />
            {[
              { hash: 'a4b3c2d1...', collected: '14:25:03', integrity: 'verified' },
              { hash: 'f8e1d034...', collected: '14:25:08', integrity: 'verified' },
              { hash: '9c7b6a5e...', collected: '14:26:12', integrity: 'verified' },
            ].map((e, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: i < 2 ? `1px solid ${COLORS.border}08` : 'none', fontSize: 11 }}>
                <span style={{ color: COLORS.cyan, fontFamily: "'JetBrains Mono', monospace" }}>{e.hash}</span>
                <span style={{ color: COLORS.textDim }}>{e.collected}</span>
                <span style={{ color: COLORS.green, fontSize: 10 }}>✓ {e.integrity}</span>
              </div>
            ))}
          </CardPanel>
        </div>
      </div>
    </div>
  );
}
