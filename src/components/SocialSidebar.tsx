export function SocialSidebar() {
  const socials = [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/ronasit/',
      svg: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/ronasit/',
      svg: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      label: 'Dribbble',
      href: 'https://dribbble.com/ronasit',
      svg: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
          <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
          <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
        </svg>
      ),
    },
    {
      label: 'Behance',
      href: 'https://www.behance.net/ronasit',
      svg: (
        <span style={{ fontSize: 12, fontWeight: 700, lineHeight: 1 }}>Bē</span>
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/ronas-it/',
      svg: (
        <span style={{ fontSize: 12, fontWeight: 700, lineHeight: 1 }}>in</span>
      ),
    },
  ];

  return (
    <aside className="social-sidebar" aria-label="Social Media">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          title={s.label}
          className="social-sidebar-btn"
        >
          {s.svg}
        </a>
      ))}
    </aside>
  );
}
