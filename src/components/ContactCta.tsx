import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './ContactCta.css';

export function ContactCta() {
  return (
    <section className="contact-cta-band" aria-label="Get in Touch">
      <div className="container">
        <div className="contact-cta-box">
          <div style={{ maxWidth: 600 }}>
            <h2 className="h3" style={{ color: '#fff', marginBottom: 12 }}>
              Have a trading partner waiting to go live?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.76)', margin: 0 }}>
              Whether it’s an EDI setup that keeps you up at night or a legacy BizTalk or Cleo platform you need to move off, we’ll start by understanding how your operation actually works.
            </p>
          </div>
          <div className="contact-cta-actions">
            <Link to="/contact" className="btn-brand" style={{ backgroundColor: 'var(--color-secondary)' }}>
              Talk to Us <ArrowUpRight size={18} />
            </Link>
            <a href="mailto:hello@logisticsstudio.com" className="underlined-link" style={{ color: '#fff' }}>
              hello@logisticsstudio.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
