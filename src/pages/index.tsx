import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { ChevronRight, AlertTriangle } from 'lucide-react';

const CONNECTORS = [
  { to: '/docs/connectors/palo-alto', name: 'Palo Alto Firewall', desc: 'NGFW & Panorama log ingestion — traffic, threat, URL filtering, WildFire.', badge: 'Stable', icon: '🔥' },
  { to: '/docs/connectors/entra-id', name: 'Microsoft Entra ID', desc: 'Identity and access events, sign-in logs, audit trails from Azure AD.', badge: 'Stable', icon: '🔑' },
  { to: '/docs/connectors/crowdstrike', name: 'CrowdStrike', desc: 'Endpoint detection, process telemetry, and threat graph events.', badge: 'Stable', icon: '🦅' },
];

const SIEMS = [
  { to: '/docs/siem/sentinel', name: 'Microsoft Sentinel', desc: 'Route normalized events to Sentinel workspaces via DCR ingestion API.', badge: 'Stable', icon: '🛡️' },
  { to: '/docs/siem/splunk', name: 'Splunk', desc: 'Forward DCEF events to Splunk HEC with index routing and field extraction.', badge: 'Stable', icon: '⚡' },
  { to: '/docs/siem/elastic', name: 'Elastic SIEM', desc: 'Index events into Elasticsearch with ECS mapping and Fleet integration.', badge: 'Beta', icon: '🔍' },
];

const STATS = [
  { value: '3', label: 'Data Connectors' },
  { value: '3', label: 'SIEM Destinations' },
  { value: '50K', label: 'Events / sec' },
  { value: 'AES-256', label: 'Encryption at Rest' },
];

const UPDATES = [
  { date: 'Nov 15, 2024', tag: 'Connector', msg: 'Palo Alto — WildFire polling interval reduced to 5 min' },
  { date: 'Nov 02, 2024', tag: 'SIEM', msg: 'Splunk HEC — added support for custom index routing' },
  { date: 'Oct 18, 2024', tag: 'Connector', msg: 'CrowdStrike — RTR session events now supported' },
  { date: 'Oct 05, 2024', tag: 'SIEM', msg: 'Elastic SIEM beta released — ECS field mapping v8.11' },
];

function CardGrid({ items }: { items: typeof CONNECTORS }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
      {items.map((c) => (
        <Link key={c.to} to={c.to} className="meridianCard">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: 22 }}>{c.icon}</span>
            <span className={c.badge === 'Beta' ? 'pill pill--amber' : 'pill pill--green'} style={{ fontSize: 11, padding: '2px 8px', margin: 0 }}>{c.badge}</span>
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>{c.name}</div>
          <div style={{ fontSize: 13, color: '#64748b', lineHeight: 1.65 }}>{c.desc}</div>
          <div style={{ marginTop: 16, fontSize: 13, color: '#0d9488', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
            View guide <ChevronRight size={13} />
          </div>
        </Link>
      ))}
    </div>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
      <div>
        <div style={{ fontSize: 11, color: '#0d9488', fontWeight: 800, letterSpacing: '0.1em', marginBottom: 6 }}>{eyebrow}</div>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', margin: 0 }}>{title}</h2>
      </div>
      <span style={{ fontSize: 13, color: '#0d9488', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
        View all <ChevronRight size={14} />
      </span>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout description="Connect your security infrastructure to any SIEM in minutes. Databahn normalizes and routes events from firewalls, identity providers, and EDR platforms.">
      <main style={{ background: '#f0f5fa', fontFamily: "'Nunito Sans', sans-serif" }}>
        {/* Hero */}
        <div style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #134e4a 55%, #0f172a 100%)',
          padding: '72px 64px 60px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Subtle grid overlay */}
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.06,
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }} />
          {/* Glow blob */}
          <div style={{ position: 'absolute', top: -60, right: 100, width: 400, height: 400, background: 'radial-gradient(circle, #0d948840 0%, transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', maxWidth: 780, margin: '0 auto', width: '100%' }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
              <span style={{ fontSize: 11, padding: '4px 12px', background: 'rgba(13,148,136,0.2)', color: '#2dd4bf', borderRadius: 20, fontWeight: 700, border: '1px solid rgba(13,148,136,0.35)', letterSpacing: '0.04em' }}>
                Documentation
              </span>
              <span style={{ fontSize: 11, padding: '4px 12px', background: 'rgba(255,255,255,0.06)', color: '#94a3b8', borderRadius: 20, fontWeight: 600, border: '1px solid rgba(255,255,255,0.1)' }}>
                v2.4 — November 2024
              </span>
            </div>

            <h1 style={{ fontSize: 52, fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 20 }}>
              Databahn<br />
              <span style={{ color: '#2dd4bf' }}>Integration Hub</span>
            </h1>

            <p style={{ fontSize: 18, color: '#94a3b8', lineHeight: 1.75, maxWidth: 600, marginBottom: 36 }}>
              Connect your security infrastructure to any SIEM in minutes. Databahn normalizes and routes events from firewalls, identity providers, and EDR platforms — all in one place.
            </p>

            <div style={{ display: 'flex', gap: 12 }}>
              <Link
                to="/docs/connectors/palo-alto"
                style={{ padding: '12px 28px', background: '#0d9488', color: '#fff', borderRadius: 10, fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}
              >
                Get Started <ChevronRight size={16} />
              </Link>
              <Link
                to="/docs/resources/templates"
                style={{ padding: '12px 24px', background: 'rgba(255,255,255,0.07)', color: '#cbd5e1', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, fontSize: 15, fontWeight: 600, textDecoration: 'none' }}
              >
                View Templates
              </Link>
            </div>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: 0, marginTop: 56, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 40 }}>
              {STATS.map((s, i) => (
                <div key={s.label} style={{ flex: 1, paddingRight: 32, borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none', paddingLeft: i > 0 ? 32 : 0 }}>
                  <div style={{ fontSize: 32, fontWeight: 800, color: '#2dd4bf', letterSpacing: '-0.03em', lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 13, color: '#64748b', marginTop: 6, fontWeight: 600 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '52px 64px', maxWidth: 1160, margin: '0 auto' }}>

          {/* Connectors */}
          <div style={{ marginBottom: 52 }}>
            <SectionHeader eyebrow="DATA SOURCES" title="Connectors" />
            <CardGrid items={CONNECTORS} />
          </div>

          {/* SIEM */}
          <div style={{ marginBottom: 52 }}>
            <SectionHeader eyebrow="DESTINATIONS" title="SIEM Integrations" />
            <CardGrid items={SIEMS} />
          </div>

          {/* Bottom row: What's new + Architecture overview */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 20 }}>
            {/* Changelog */}
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 28, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', margin: 0 }}>Recent Updates</h3>
                <Link to="/docs/resources/changelog" style={{ fontSize: 12, color: '#0d9488', fontWeight: 700 }}>All changes →</Link>
              </div>
              {UPDATES.map((u) => (
                <div key={u.msg} style={{ display: 'flex', gap: 14, paddingBottom: 16, marginBottom: 16, borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{ flexShrink: 0, paddingTop: 2 }}>
                    <span style={{ fontSize: 10, padding: '2px 7px', background: u.tag === 'Connector' ? '#eff6ff' : '#f0fdfa', color: u.tag === 'Connector' ? '#1d4ed8' : '#0d9488', borderRadius: 4, fontWeight: 700, border: `1px solid ${u.tag === 'Connector' ? '#bfdbfe' : '#99f6e4'}` }}>{u.tag}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, color: '#0f172a', lineHeight: 1.5, marginBottom: 3 }}>{u.msg}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>{u.date}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Architecture */}
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 28, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: 8 }}>How Databahn Works</h3>
              <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7, marginBottom: 24 }}>
                Databahn sits between your security data sources and SIEM destinations, normalizing every event into a common format before delivery.
              </p>
              {/* Architecture diagram */}
              <div style={{ background: '#f8fafc', borderRadius: 10, padding: '20px 16px', display: 'flex', alignItems: 'center', gap: 0, border: '1px solid #e2e8f0' }}>
                {/* Sources */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {['Palo Alto', 'Entra ID', 'CrowdStrike'].map((s) => (
                    <div key={s} style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 6, padding: '6px 10px', fontSize: 11, color: '#1d4ed8', fontWeight: 700, textAlign: 'center' }}>{s}</div>
                  ))}
                </div>
                {/* Arrow */}
                <div style={{ padding: '0 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                  <div style={{ width: 40, height: 2, background: 'linear-gradient(90deg, #bfdbfe, #0d9488)' }} />
                  <div style={{ fontSize: 10, color: '#94a3b8' }}>DCEF</div>
                </div>
                {/* Engine */}
                <div style={{ width: 72, height: 72, background: 'linear-gradient(135deg, #0d9488, #0f766e)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.7)', fontWeight: 800 }}>DATA</div>
                    <div style={{ fontSize: 11, color: '#fff', fontWeight: 800 }}>BAHN</div>
                  </div>
                </div>
                {/* Arrow */}
                <div style={{ padding: '0 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                  <div style={{ width: 40, height: 2, background: 'linear-gradient(90deg, #0d9488, #818cf8)' }} />
                  <div style={{ fontSize: 10, color: '#94a3b8' }}>route</div>
                </div>
                {/* Destinations */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {['Sentinel', 'Splunk', 'Elastic'].map((s) => (
                    <div key={s} style={{ background: '#f5f3ff', border: '1px solid #ddd6fe', borderRadius: 6, padding: '6px 10px', fontSize: 11, color: '#6d28d9', fontWeight: 700, textAlign: 'center' }}>{s}</div>
                  ))}
                </div>
              </div>
              <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
                <Link to="/docs/connectors/palo-alto" style={{ flex: 1, padding: 10, background: '#f0fdfa', border: '1px solid #99f6e4', borderRadius: 8, fontSize: 13, color: '#0d9488', fontWeight: 700, textAlign: 'center', textDecoration: 'none' }}>
                  Start with Connectors
                </Link>
                <Link to="/docs/siem/sentinel" style={{ flex: 1, padding: 10, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 13, color: '#475569', fontWeight: 700, textAlign: 'center', textDecoration: 'none' }}>
                  Configure SIEM
                </Link>
              </div>
            </div>
          </div>

          <div style={{ height: 56 }} />
        </div>
      </main>
    </Layout>
  );
}
