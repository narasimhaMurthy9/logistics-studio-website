import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { TECHNOLOGIES } from '../data/siteData';
import './SubPages.css';

export function TechnologiesPage() {
  const { slug } = useParams<{ slug?: string }>();

  if (slug) {
    const tech = TECHNOLOGIES.find((t) => t.slug === slug) || TECHNOLOGIES[0];
    return (
      <div>
        <section className="page-hero-band">
          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link> / <Link to="/technologies">Technologies</Link> / <span>{tech.name}</span>
            </div>
            <span className="tag-pill" style={{ marginBottom: 14 }}>{tech.category}</span>
            <h1 className="h1" style={{ color: '#fff', maxWidth: 780, marginBottom: 16 }}>
              {tech.name} Development Services
            </h1>
            <p className="body-large" style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 660, margin: 0 }}>
              {tech.tagline}
            </p>
          </div>
        </section>

        <section className="section-wrapper">
          <div className="container detail-grid">
            <div>
              <h2 className="h3" style={{ marginBottom: 16 }}>Why we build with {tech.name}</h2>
              <p className="text-muted" style={{ marginBottom: 28 }}>{tech.description}</p>
              <h3 className="h5" style={{ marginBottom: 16 }}>Ideal Use Cases</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {tech.useCases.map((u) => (
                  <div key={u} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={20} color="var(--color-brand)" />
                    <span style={{ fontWeight: 500 }}>{u}</span>
                  </div>
                ))}
              </div>
            </div>
            <aside className="sidebar-box">
              <h3 className="h5" style={{ marginBottom: 12 }}>Hire {tech.name} Engineers</h3>
              <p className="body-small text-muted" style={{ marginBottom: 24 }}>
                Need senior {tech.name} developers for your product or dedicated team?
              </p>
              <Link to="/contact" className="btn-brand" style={{ width: '100%' }}>
                Discuss Your Stack <ArrowUpRight size={18} />
              </Link>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Technologies</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 780, marginBottom: 16 }}>
            Our Technology Stack
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 660, margin: 0 }}>
            Modern, battle-tested frameworks and cloud infrastructure for fast, maintainable digital products.
          </p>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="cards-grid-3">
            {TECHNOLOGIES.map((t) => (
              <Link key={t.slug} to={`/technologies/${t.slug}`} className="surface-card">
                <span className="tag-pill" style={{ alignSelf: 'flex-start' }}>{t.category}</span>
                <h2 className="h5">{t.name}</h2>
                <p className="body-small text-muted" style={{ margin: 0, flex: 1 }}>{t.tagline}</p>
                <span className="underlined-link" style={{ alignSelf: 'flex-start', fontSize: 14 }}>
                  Explore {t.name} <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
