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
            <h3 className="footer-heading">AI & Services</h3>
            <ul className="footer-links">
              <li><Link to="/services/loadboard-management-agent" className="footer-link">Loadboard Management Agent</Link></li>
              <li><Link to="/services/email-to-order-agent" className="footer-link">Email-to-Order Agent</Link></li>
              <li><Link to="/services/intelligent-pricing-engine" className="footer-link">Intelligent Pricing Engine</Link></li>
              <li><Link to="/services/invoice-processing-agent" className="footer-link">Invoice Processing Agent</Link></li>
              <li><Link to="/services/bol-pod-document-agent" className="footer-link">BOL, POD & Document Agent</Link></li>
              <li><Link to="/services/tracking-exception-management" className="footer-link">Tracking & Exception Mgmt</Link></li>
              <li><Link to="/services/agentic-ai-solutions" className="footer-link">Agentic AI Solutions</Link></li>
              <li><Link to="/services/enterprise-solutions" className="footer-link">Enterprise Solutions</Link></li>
              <li><Link to="/services/integration-edi" className="footer-link">Integration & EDI</Link></li>
              <li><Link to="/services/mobile-development" className="footer-link">Mobile Development</Link></li>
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
