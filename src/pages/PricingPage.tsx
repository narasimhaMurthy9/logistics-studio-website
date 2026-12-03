import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import './SubPages.css';

const MODELS = [
  {
    name: 'Project',
    subtitle: 'Fixed scope & timeline',
    desc: 'Delivered end-to-end by our team with clear milestones and defined outcomes.',
    goodFor: 'A platform migration, a batch of trading partner onboardings, or a new ERP/WMS/TMS integration.',
    features: ['Fixed scope & timeline', 'Complete map & partner inventory', 'End-to-end testing & go-live'],
  },
  {
    name: 'Dedicated Team',
    subtitle: 'Assigned to your priorities',
    desc: 'Engineers who already know logistics, working inside your team from our 400-engineer bench.',
    goodFor: 'Ongoing development, custom TMS/WMS platforms, and long-term product roadmaps.',
    features: ['Domain-experienced engineers', 'Productive from sprint one', 'Scale capacity up or down'],
    highlighted: true,
  },
  {
    name: 'Managed Service',
    subtitle: 'Ongoing SLA ownership',
    desc: 'We own your EDI operation—onboarding, mapping, connectivity, monitoring, and support—under one agreement.',
    goodFor: 'EDI support and monitoring, or fully managed EDI without hiring in-house specialists.',
    features: ['Named specialist team', 'Proactive monitoring & alerts', 'Fixed monthly / per-partner options'],
  },
];

export function PricingPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Engagement Models</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 820, marginBottom: 16 }}>
            Three Flexible Ways to Work With LogisticsStudio
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 680, margin: 0 }}>
            Move seamlessly between Project, Dedicated Team, and Managed Service models as your operational needs evolve.
          </p>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="cards-grid-3">
            {MODELS.map((m) => (
              <div
                key={m.name}
                className="surface-card"
                style={
                  m.highlighted
                    ? { background: 'var(--color-band)', color: '#fff', borderColor: 'var(--color-secondary)' }
                    : undefined
                }
              >
                <span className="body-small" style={{ color: m.highlighted ? 'var(--color-secondary)' : 'var(--color-brand)', fontWeight: 700 }}>
                  {m.subtitle}
                </span>
                <h2 className="h4" style={{ color: m.highlighted ? '#fff' : undefined }}>{m.name}</h2>
                <p className="body-small" style={{ opacity: 0.85, margin: 0 }}>{m.desc}</p>
                <div className="body-small" style={{ opacity: 0.75, paddingTop: 8 }}>
                  <strong>Best for:</strong> {m.goodFor}
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  {m.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                      <Check size={16} color={m.highlighted ? 'var(--color-secondary)' : 'var(--color-brand)'} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={m.highlighted ? 'btn-brand' : 'btn-outline'}
                  style={m.highlighted ? { backgroundColor: 'var(--color-secondary)' } : undefined}
                >
                  Discuss {m.name} <ArrowUpRight size={17} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
