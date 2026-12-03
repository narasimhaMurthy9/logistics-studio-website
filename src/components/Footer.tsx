import { lazy, Suspense } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { EXPERTISE_AREAS, TECHNOLOGIES } from '../data/siteData';
import './Footer.css';

const FooterPhysics = lazy(() => import('./FooterPhysics').then((m) => ({ default: m.FooterPhysics })));

export function Footer() {
  const { pathname } = useLocation();

  return (
    <footer className="site-footer">
      <Suspense fallback={null}>
        <FooterPhysics key={pathname} />
      </Suspense>
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-heading">EDI & Services</h3>
            <ul className="footer-links">
              <li><Link to="/services/edi-services" className="footer-link">EDI Services (Full Lifecycle)</Link></li>
              <li><Link to="/services/edi-strategy-assessment" className="footer-link">EDI Strategy & Assessment</Link></li>
              <li><Link to="/services/trading-partner-onboarding" className="footer-link">Trading Partner Onboarding</Link></li>
              <li><Link to="/services/edi-mapping-translation" className="footer-link">EDI Mapping & Translation</Link></li>
              <li><Link to="/services/edi-erp-wms-tms-integration" className="footer-link">ERP, WMS & TMS Integration</Link></li>
              <li><Link to="/services/managed-edi-services" className="footer-link">Managed EDI Services</Link></li>
              <li><Link to="/services/strategy-development" className="footer-link">Strategy & Development</Link></li>
              <li><Link to="/services/dedicated-teams" className="footer-link">Dedicated Teams</Link></li>
              <li><Link to="/services/ai-data-science" className="footer-link">AI & Data Science</Link></li>
              <li><Link to="/services/legacy-migration-modernization" className="footer-link">Legacy Migration</Link></li>
              <li><Link to="/services" className="footer-link" style={{ color: 'var(--color-secondary)' }}>All services</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              <li><Link to="/how-we-work" className="footer-link">How we work</Link></li>
              <li><Link to="/about" className="footer-link">Why LogisticsStudio</Link></li>
              <li><Link to="/cases" className="footer-link">Solutions & Cases</Link></li>
              <li><Link to="/design-projects" className="footer-link">Blueprints</Link></li>
              <li><Link to="/pricing" className="footer-link">Engagement Models</Link></li>
              <li><Link to="/blog" className="footer-link">Insights</Link></li>
              <li><Link to="/contact" className="footer-link">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Logistics Focus</h3>
            <ul className="footer-links">
              {EXPERTISE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link to={`/expertise/${area.slug}`} className="footer-link">
                    {area.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/expertise" className="footer-link" style={{ color: 'var(--color-secondary)' }}>
                  Standards & X12 Docs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Platforms & Tech</h3>
            <ul className="footer-links">
              {TECHNOLOGIES.map((tech) => (
                <li key={tech.slug}>
                  <Link to={`/technologies/${tech.slug}`} className="footer-link">
                    {tech.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact-block">
            <div>
              <span className="footer-contact-label">Tagline</span>
              <div className="footer-contact-value" style={{ color: 'var(--color-accent-amber)' }}>
                Innovate, Automate & Predict
              </div>
            </div>
            <div>
              <span className="footer-contact-label">Write</span>
              <a href="mailto:hello@logisticsstudio.com" className="footer-contact-value">
                hello@logisticsstudio.com
              </a>
            </div>
            <div>
              <span className="footer-contact-label">Track Record</span>
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>
                14 Years in Logistics Only
                <br />
                400+ Domain Engineers
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} Logistics Studio — Innovate, Automate & Predict. All rights reserved.</div>
          <div className="footer-legal-links">
            <Link to="/offer" className="footer-link">Terms of Service</Link>
            <Link to="/privacy-policy" className="footer-link">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
