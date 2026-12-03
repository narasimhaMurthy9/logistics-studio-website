import { Link } from 'react-router-dom';
import './SubPages.css';

export function LegalPage({ type }: { type: 'offer' | 'privacy' }) {
  const isPrivacy = type === 'privacy';
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>{isPrivacy ? 'Privacy Policy' : 'Public Offer Agreement'}</span>
          </div>
          <h1 className="h1">{isPrivacy ? 'Privacy Policy' : 'Public Offer Agreement'}</h1>
        </div>
      </section>
      <section className="section-wrapper">
        <div className="container" style={{ maxWidth: 820 }}>
          <p className="text-muted">
            {isPrivacy
              ? 'Ronas IT respects your privacy and processes personal data strictly in accordance with GDPR and applicable European Union data protection regulations. Information submitted via our contact forms is used solely to evaluate and respond to your project inquiry.'
              : 'This Public Offer Agreement defines the general terms under which Ronas IT (10151 Ahtri 12, Tallinn, Estonia) provides software design, development, and maintenance services. Specific scope, deliverables, and pricing are governed by individual Statements of Work.'}
          </p>
          <p className="text-muted">
            For any legal or privacy inquiries, please contact{' '}
            <a href="mailto:hello@ronasit.com" style={{ color: 'var(--color-brand)' }}>
              hello@ronasit.com
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
