import { lazy, Suspense } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-links">
              <li><Link to="/services/loadboard-management-agent" className="footer-link">AI &amp; Automation</Link></li>
              <li><Link to="/services/enterprise-solutions" className="footer-link">Enterprise Solutions</Link></li>
              <li><Link to="/services/integration-edi" className="footer-link">Integration &amp; EDI</Link></li>
              <li><Link to="/services/legacy-migration-modernization" className="footer-link">Legacy Migration</Link></li>
              <li><Link to="/services" className="footer-link" style={{ color: 'var(--color-secondary)' }}>All services</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              <li><Link to="/how-we-work" className="footer-link">How we work</Link></li>
              <li><Link to="/about" className="footer-link">Why LogisticsStudio</Link></li>
              <li><Link to="/cases" className="footer-link">Solutions &amp; Cases</Link></li>
              <li><Link to="/contact" className="footer-link">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Platforms &amp; Standards</h3>
            <ul className="footer-links">
              <li><Link to="/technologies" className="footer-link">EDI Platforms &amp; Stack</Link></li>
              <li><Link to="/expertise" className="footer-link">Logistics &amp; X12 Standards</Link></li>
              <li><Link to="/pricing" className="footer-link">Engagement Models</Link></li>
            </ul>
          </div>

          <div className="footer-contact-block">
            <div>
              <span className="footer-contact-label">Write</span>
              <a href="mailto:hello@logisticsstudio.com" className="footer-contact-value">
                test@logisticsstudio.com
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
