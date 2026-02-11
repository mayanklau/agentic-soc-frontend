import { useState } from 'react';
import { COLORS } from '../../utils/theme';
import { MetricCard, CardPanel, SectionHeader, ActionBtn, Badge, Table, StatusDot, Timeline } from '../shared';

const IOCS = [
  { type: 'IP', value: '185.220.101.34', source: 'MISP', confidence: 95, tags: ['APT29', 'C2'], firstSeen: '2h ago', hits: 12 },
  { type: 'Domain', value: 'update-svc.xyz', source: 'STIX', confidence: 88, tags: ['Phishing', 'APT28'], firstSeen: '6h ago', hits: 3 },
  { type: 'Hash', value: 'a4b3c2...f8e1d0', source: 'Custom Feed', confidence: 99, tags: ['Ransomware', 'LockBit'], firstSeen: '45m ago', hits: 1 },
  { type: 'URL', value: 'https://cdn-dl.info/pkg.exe', source: 'MISP', confidence: 72, tags: ['Downloader'], firstSeen: '1d ago', hits: 0 },
  { type: 'IP', value: '91.234.56.78', source: 'STIX', confidence: 81, tags: ['Scanner', 'Recon'], firstSeen: '3h ago', hits: 7 },
];

const THREAT_ACTORS = [
  { name: 'APT29 (Cozy Bear)', origin: 'Russia', targets: 'Government, Defense', ttp: 'Spearphishing, Supply Chain', severity: 'critical' },
  { name: 'APT28 (Fancy Bear)', origin: 'Russia', targets: 'Political, Military', ttp: 'Credential Harvest, Zero-days', severity: 'critical' },
  { name: 'Lazarus Group', origin: 'North Korea', targets: 'Financial, Crypto', ttp: 'Social Engineering, Watering Hole', severity: 'high' },
  { name: 'LockBit 3.0', origin: 'Multi-national', targets: 'All Sectors', ttp: 'RaaS, Double Extortion', severity: 'critical' },
];

const CAMPAIGNS = [
  { time: '2026-02-11', title: 'Operation Midnight Storm', detail: 'APT29 campaign targeting defense contractors via supply chain compromise', color: COLORS.red },
  { time: '2026-02-09', title: 'LockBit 3.0 Wave', detail: 'Mass ransomware deployment targeting healthcare sector', color: COLORS.red },
  { time: '2026-02-07', title: 'Credential Harvest #47', detail: 'APT28 phishing campaign using OAuth token theft', color: COLORS.orange },
  { time: '2026-02-04', title: 'Crypto Drain Operation', detail: 'Lazarus Group targeting DeFi protocols via fake job offers', color: COLORS.yellow },
];

const FEEDS = [
  { name: 'MISP Community', status: 'active', lastSync: '2m ago', iocs: '4,230' },
  { name: 'AlienVault OTX', status: 'active', lastSync: '8m ago', iocs: '3,102' },
  { name: 'CISA Advisories', status: 'active', lastSync: '1h ago', iocs: '847' },
  { name: 'VirusTotal', status: 'active', lastSync: '5m ago', iocs: '2,418' },
  { name: 'Custom Internal', status: 'warning', lastSync: '3h ago', iocs: '2,250' },
];

export default function ThreatIntelAgent() {
  const [feedTab, setFeedTab] = useState('iocs');

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard label="Active IOCs" value="12,847" sub="IPs: 4.2K | Domains: 3.1K | Hashes: 5.5K" accent={COLORS.purple} icon="🔮" trend={8} />
        <MetricCard label="Feed Sources" value="14" sub="MISP: 6 | STIX: 5 | Custom: 3" accent={COLORS.cyan} icon="📡" />
        <MetricCard label="IOC Matches / 24h" value="234" accent={COLORS.red} icon="🎯" trend={45} />
        <MetricCard label="Avg Confidence" value="82.4%" accent={COLORS.green} icon="📊" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 20 }}>
        <CardPanel>
          <SectionHeader title="Indicator of Compromise Database" actions={
            <div style={{ display: 'flex', gap: 6 }}>
              <ActionBtn small active={feedTab === 'iocs'} onClick={() => setFeedTab('iocs')}>IOCs</ActionBtn>
              <ActionBtn small active={feedTab === 'actors'} onClick={() => setFeedTab('actors')}>Threat Actors</ActionBtn>
              <ActionBtn small active={feedTab === 'campaigns'} onClick={() => setFeedTab('campaigns')}>Campaigns</ActionBtn>
            </div>
          } />

          {feedTab === 'iocs' && (
            <Table
              columns={[
                { label: 'Type', render: r => <span style={{ color: COLORS.purple, fontWeight: 700, fontSize: 10, padding: '2px 6px', background: COLORS.purpleDim, borderRadius: 3 }}>{r.type}</span> },
                { label: 'Value', render: r => <span style={{ color: COLORS.text, fontFamily: "'JetBrains Mono', monospace" }}>{r.value}</span> },
                { label: 'Source', key: 'source' },
                { label: 'Confidence', render: r => <span style={{ color: r.confidence > 85 ? COLORS.green : r.confidence > 70 ? COLORS.yellow : COLORS.red }}>{r.confidence}%</span> },
                { label: 'Tags', render: r => r.tags.map((t, i) => <span key={i} style={{ fontSize: 9, padding: '2px 6px', marginRight: 4, background: `${COLORS.cyan}15`, border: `1px solid ${COLORS.cyan}33`, borderRadius: 2, color: COLORS.cyan }}>{t}</span>) },
                { label: 'Hits', render: r => <span style={{ color: r.hits > 0 ? COLORS.red : COLORS.textDim, fontWeight: 700 }}>{r.hits}</span> },
              ]}
              rows={IOCS}
            />
          )}

          {feedTab === 'actors' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {THREAT_ACTORS.map((a, i) => (
                <div key={i} style={{ padding: 14, background: `${COLORS.red}08`, border: `1px solid ${COLORS.red}22`, borderRadius: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontWeight: 700, color: COLORS.text, fontSize: 13 }}>{a.name}</span>
                    <Badge severity={a.severity} />
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.textDim, lineHeight: 1.8 }}>
                    Origin: <span style={{ color: COLORS.text }}>{a.origin}</span><br />
                    Targets: <span style={{ color: COLORS.text }}>{a.targets}</span><br />
                    TTPs: <span style={{ color: COLORS.text }}>{a.ttp}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {feedTab === 'campaigns' && <Timeline events={CAMPAIGNS} />}
        </CardPanel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <CardPanel glow>
            <SectionHeader title="STIX/TAXII Feed Status" />
            {FEEDS.map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 4 ? `1px solid ${COLORS.border}08` : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <StatusDot status={f.status} />
                  <span style={{ fontSize: 12, color: COLORS.text }}>{f.name}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "'JetBrains Mono', monospace" }}>{f.lastSync}</div>
                  <div style={{ fontSize: 10, color: COLORS.cyan }}>{f.iocs} IOCs</div>
                </div>
              </div>
            ))}
          </CardPanel>

          <CardPanel>
            <SectionHeader title="TI Enrichment Pipeline" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Ingest → Parse', 'Deduplicate', 'Score Confidence', 'Correlate w/ Bead Memory', 'Push to Detection Engine'].map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 4, background: `${COLORS.green}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: COLORS.green, fontFamily: "'JetBrains Mono', monospace" }}>{i + 1}</div>
                  <span style={{ fontSize: 11, color: COLORS.text }}>{s}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 10, color: COLORS.green }}>✓</span>
                </div>
              ))}
            </div>
          </CardPanel>
        </div>
      </div>
    </div>
  );
}
