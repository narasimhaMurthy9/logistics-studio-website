export interface ServiceItem {
  slug: string;
  title: string;
  category: 'EDI Services' | 'Strategy & Development' | 'Dedicated Teams' | 'AI & Data Science' | 'Modernization' | 'Sustainability';
  description: string;
  whoItsFor: string;
  howWeDeliver: string[];
  whyItMatters: string;
  deliverables: string[];
  timeline: string;
  startingPrice: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  summary: string;
  tags: string[];
  industry: string;
  imageLight: string;
  imageDark: string;
  theme: 'light' | 'dark';
  duration: string;
  teamSize: string;
  challenge: string;
  solution: string;
  results: string[];
  stack: string[];
}

export interface DesignProject {
  slug: string;
  title: string;
  category: 'EDI Architecture' | 'TMS / WMS' | 'AI & Forecasting' | 'Modernization' | 'Sustainability';
  likes: number;
  views: string;
  gradient: string;
  accent: string;
  description: string;
  tags: string[];
}

export interface TechItem {
  slug: string;
  name: string;
  category: 'EDI Platform' | 'Backend' | 'Frontend & Mobile' | 'AI & Cloud';
  tagline: string;
  description: string;
  useCases: string[];
}

export interface ExpertiseItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  solutions: string[];
  stats: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: 'EDI Services' | 'Modernization' | 'TMS / WMS' | 'AI & Data Science' | 'Sustainability';
  date: string;
  readTime: string;
  excerpt: string;
  author: string;
  authorRole: string;
  content: string[];
}

export const SERVICE_MEGA_MENU = [
  {
    category: 'EDI Services',
    href: '/services/edi-services',
    items: [
      { label: '1. EDI Strategy & Assessment', href: '/services/edi-strategy-assessment' },
      { label: '2. Trading Partner Onboarding', href: '/services/trading-partner-onboarding' },
      { label: '3. EDI Mapping & Translation', href: '/services/edi-mapping-translation' },
      { label: '4. ERP, WMS & TMS Integration', href: '/services/edi-erp-wms-tms-integration' },
      { label: '5. Communication & Connectivity', href: '/services/edi-communication-connectivity' },
      { label: '6. Testing & Compliance', href: '/services/edi-testing-certification' },
      { label: '7. EDI Support & Monitoring', href: '/services/edi-support-monitoring' },
      { label: '8. Managed EDI Services', href: '/services/managed-edi-services' },
      { label: '9. EDI Migration & Modernization', href: '/services/edi-migration-modernization' },
    ],
  },
  {
    category: 'Strategy & Development',
    href: '/services/strategy-development',
    items: [
      { label: 'Technology Roadmaps & Architecture', href: '/services/strategy-development' },
      { label: 'Custom Logistics Platforms & Portals', href: '/services/custom-logistics-platforms' },
      { label: 'Java & Spring Boot / Python / Rails', href: '/services/strategy-development' },
      { label: 'React & Native Mobile (iOS/Android)', href: '/services/strategy-development' },
      { label: 'Terraform Infrastructure as Code', href: '/services/strategy-development' },
    ],
  },
  {
    category: 'Dedicated Teams & AI',
    href: '/services/dedicated-teams',
    items: [
      { label: 'Dedicated Teams / Staff Augmentation', href: '/services/dedicated-teams' },
      { label: '400+ Logistics-Experienced Engineers', href: '/about' },
      { label: 'AI & Data Science (IBM watsonx)', href: '/services/ai-data-science' },
      { label: 'Forecasting & Exception Automation', href: '/services/ai-data-science' },
    ],
  },
  {
    category: 'Modernization & ESG',
    href: '/services/legacy-migration-modernization',
    items: [
      { label: 'Legacy Migration & Modernization', href: '/services/legacy-migration-modernization' },
      { label: 'BizTalk / Cleo / Sterling Upgrades', href: '/technologies' },
      { label: 'Supply Chain Sustainability', href: '/services/supply-chain-sustainability' },
      { label: 'Standards & X12 Documents', href: '/expertise' },
    ],
  },
];

export const HOME_GOAL_CARDS = [
  {
    number: '01',
    title: 'Onboard trading partners, automate EDI mapping, and eliminate manual re-keying into your WMS or TMS',
    href: '/services/edi-services',
  },
  {
    number: '02',
    title: 'Migrate off ageing BizTalk Server, Cleo, or in-house EDI platforms without breaking live operations',
    href: '/services/legacy-migration-modernization',
  },
  {
    number: '03',
    title: 'Scale engineering capacity with 400+ logistics specialists or build custom freight and warehouse platforms',
    href: '/services/dedicated-teams',
  },
];

export const HOME_DESIGN_ITEMS = [
  {
    title: 'EDI Strategy & Partner Onboarding',
    description:
      'Review how your EDI works today and onboard new carriers, shippers, vendors, and retailers from implementation guide through AS2/SFTP/VAN setup, testing, certification, and go-live.',
    imageLight: '/img/home/websites-light.webp',
    imageDark: '/img/home/websites-dark.webp',
    href: '/services/trading-partner-onboarding',
  },
  {
    title: 'EDI Mapping & ERP/WMS/TMS Integration',
    description:
      'Build and maintain X12 maps in BizTalk, Cleo, IBM Sterling, and CData—and connect EDI directly to your ERP, WMS, and TMS via APIs, queues, and database bridges with zero re-keying.',
    imageLight: '/img/home/mobile-apps-light.webp',
    imageDark: '/img/home/mobile-apps-dark.webp',
    href: '/services/edi-mapping-translation',
  },
  {
    title: 'Connectivity & Compliance Testing',
    description:
      'Manage AS2 certificates, MDN receipts, SFTP/FTPS, VANs, and APIs while validating syntax and 997, 999, and TA1 acknowledgments to eliminate chargebacks.',
    imageLight: '/img/home/branding.webp',
    imageDark: '/img/home/branding.webp',
    href: '/services/edi-testing-certification',
  },
  {
    title: 'Support, Managed EDI & Modernization',
    description:
      'Proactive transaction monitoring, exception handling, root cause analysis, full managed EDI outsourcing, or phased migrations off legacy platforms.',
    imageLight: '/img/home/concept.webp',
    imageDark: '/img/home/concept.webp',
    href: '/services/managed-edi-services',
  },
];

export const HOME_DEV_ITEMS = [
  {
    title: 'Strategy & Custom Development',
    description:
      'Technology roadmaps, architecture, and custom logistics software planned and built by one team using Java & Spring Boot, Python, Ruby on Rails, React, iOS/Android, and Terraform.',
    imageLight: '/img/home/web-services-light.webp',
    imageDark: '/img/home/web-services-dark.webp',
    href: '/services/strategy-development',
  },
  {
    title: 'Dedicated Teams / Staff Augmentation',
    description:
      'Draw from our 400-engineer bench built over 14 years in logistics. Engineers join your team already knowing what a load tender, ASN, or freight invoice is—productive from sprint one.',
    imageLight: '/img/home/native-light.webp',
    imageDark: '/img/home/native-dark.webp',
    href: '/services/dedicated-teams',
  },
  {
    title: 'AI & Data Science',
    description:
      'Turn operational data flowing through EDI, TMS, and WMS into forecasting, pattern and exception detection, and workflow automation using platforms such as IBM watsonx.',
    imageLight: '/img/home/hybrid-light.webp',
    imageDark: '/img/home/hybrid-dark.webp',
    href: '/services/ai-data-science',
  },
  {
    title: 'Supply Chain Sustainability',
    description:
      'Technology support for emissions data capture, reporting, route and load optimisation, and pulling sustainability metrics from partner EDI and telematics.',
    imageLight: '/img/home/quality-light.webp',
    imageDark: '/img/home/quality-dark.webp',
    href: '/services/supply-chain-sustainability',
  },
];

export const HOME_MAINTENANCE_ITEMS = [
  {
    title: 'Legacy Migration & Modernization',
    description:
      'Move off older BizTalk Server, Cleo, Sterling, or home-grown EDI scripts in planned waves—running old and new side by side so live trading partners are never put at risk.',
    imageLight: '/img/home/postrelease.webp',
    imageDark: '/img/home/postrelease.webp',
    href: '/services/legacy-migration-modernization',
  },
  {
    title: 'Platforms & X12 Standards',
    description:
      'Deep production experience across BizTalk Server, Cleo, IBM Sterling B2B Integrator, and CData—covering Truckload/LTL (204, 214, 210), Ocean (300–322), Warehousing (940, 945, 846), and Retail (850, 856, 810).',
    imageLight: '/img/home/administration.webp',
    imageDark: '/img/home/administration.webp',
    href: '/technologies',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'edi-lifecycle-3pl',
    client: 'EDI Services',
    title: 'End-to-end EDI onboarding, mapping & 997/999 compliance for 40–400+ trading partners',
    summary:
      'Full lifecycle EDI strategy, AS2/SFTP/VAN connectivity, X12 mapping, and proactive transaction monitoring for high-volume 3PLs and freight forwarders.',
    tags: ['EDI', 'X12', 'AS2 / SFTP'],
    industry: '3PL & Freight',
    imageLight: '/img/home/home-bankofamerica-light.webp',
    imageDark: '/img/home/home-bankofamerica-dark.webp',
    theme: 'light',
    duration: 'Ongoing Managed Service',
    teamSize: 'Dedicated EDI Pod',
    challenge:
      'EDI grew one trading partner at a time, leaving fragile maps, expiring certificates, manual VAN workarounds, and costly retailer ASN chargebacks.',
    solution:
      'Implemented standardized partner onboarding, automated 997/999/TA1 acknowledgment tracking, and documented maps across BizTalk Server and Cleo.',
    results: [
      'Zero missed certificate renewals with proactive expiry tracking',
      'Repeatable partner onboarding cutting go-live time significantly',
      'Full visibility across volumes, error rates, and partner performance',
    ],
    stack: ['BizTalk Server', 'Cleo', 'AS2 / MDN', 'SFTP', 'X12'],
  },
  {
    slug: 'erp-wms-tms-integration',
    client: 'ERP / WMS / TMS Integration',
    title: 'Automated load tender (204), ASN (856), and freight invoice (210) flows with zero re-keying',
    summary:
      'Connecting EDI directly to the business systems that run your operation—including REST/JSON API-to-EDI bridges.',
    tags: ['WMS', 'TMS', 'API-to-EDI'],
    industry: 'Warehousing & Carriers',
    imageLight: '/img/home/home-facta-light.webp',
    imageDark: '/img/home/home-facta-dark.webp',
    theme: 'dark',
    duration: '3–5 months',
    teamSize: '4 Engineers, 2 EDI Specialists',
    challenge:
      'ASNs (856) and load tenders (204) arrived via EDI but were still keyed into the WMS and TMS by hand, causing delays and billing errors.',
    solution:
      'Engineered an integration layer using message queues, database connectors, and API-to-EDI bridges so partners on REST/JSON trade seamlessly with EDI.',
    results: [
      'Eliminated manual re-keying between EDI and WMS/TMS',
      'Supported split shipments, partial receipts, and multi-stop loads',
      'Real-time 214 shipment status and 210 freight invoice automation',
    ],
    stack: ['Java & Spring Boot', 'IBM Sterling', 'CData', 'REST APIs'],
  },
  {
    slug: 'legacy-edi-modernization',
    client: 'Legacy Migration',
    title: 'Phased migration off ageing BizTalk Server, Cleo, and in-house EDI scripts',
    summary:
      'Moving off legacy platforms and expensive VAN arrangements to modern cloud infrastructure without a big-bang cutover.',
    tags: ['BizTalk', 'Modernization', 'Cloud'],
    industry: 'Logistics & 3PL',
    imageLight: '/img/home/home-selfcare-light.webp',
    imageDark: '/img/home/home-selfcare-dark.webp',
    theme: 'light',
    duration: '4–6 months',
    teamSize: '5 Engineers, 1 Architect',
    challenge:
      'Core operations depended on older BizTalk Server environments and home-grown scripts understood by only one engineer.',
    solution:
      'Audited every partner, map, and connection; rebuilt profiles on the target platform; ran old and new side by side; and migrated partners in planned waves.',
    results: [
      'Zero disruption to live trading partners during cutover',
      'Lowered VAN costs by moving eligible partners to direct AS2/SFTP',
      'Fully documented maps and Terraform-managed cloud infrastructure',
    ],
    stack: ['BizTalk Server', 'Cleo', 'Terraform', 'AWS / Cloud'],
  },
  {
    slug: 'ai-logistics-forecasting',
    client: 'AI & Data Science',
    title: 'Predictive exception detection and automation built on live EDI & TMS data',
    summary:
      'Applied AI and data science for freight forwarders and warehouse operators moving from reactive firefighting to predictive operations.',
    tags: ['AI', 'Data Science', 'IBM watsonx'],
    industry: 'Freight Forwarding',
    imageLight: '/img/home/home-delivery-light.webp',
    imageDark: '/img/home/home-delivery-dark.webp',
    theme: 'light',
    duration: '3–4 months',
    teamSize: '3 Data Scientists, 2 Engineers',
    challenge:
      'Massive operational data flowing through EDI, TMS, and WMS was only used for basic after-the-fact reporting.',
    solution:
      'Built forecasting and anomaly-detection models on live operational streams—leveraging IBM watsonx where appropriate—to flag exceptions early.',
    results: [
      'Early detection of shipment delays and EDI acknowledgment gaps',
      'Automated exception routing reducing repetitive manual triage',
      'Actionable capacity and volume forecasting for warehouse teams',
    ],
    stack: ['Python', 'IBM watsonx', 'EDI Streams', 'React'],
  },
];

export const TESTIMONIALS = [
  {
    id: 'logistics-only',
    name: 'Logistics only, for 14 years',
    company: '100% Dedicated to One Industry',
    avatar: '/img/avatar-1.webp',
    rating: '5.0',
    quote:
      'We don’t split our attention across banking, retail and healthcare. Everything we’ve learned over 14 years has come from logistics—serving 3PLs, freight forwarders, warehouse operators, and last mile carriers.',
  },
  {
    id: 'domain-engineers',
    name: '400 engineers who know the domain',
    company: 'Productive From Sprint One',
    avatar: '/img/avatar-2.webp',
    rating: '5.0',
    quote:
      'Our people understand freight, warehousing and EDI as well as they understand code. They already know how a 204 load tender, an 856 ASN, or a 210 freight invoice moves through your business.',
  },
  {
    id: 'whole-lifecycle',
    name: 'The whole EDI lifecycle under one roof',
    company: 'Strategy to 24/7 Managed EDI',
    avatar: '/img/avatar-3.webp',
    rating: '5.0',
    quote:
      'Strategy, partner onboarding, mapping, ERP/WMS/TMS integration, AS2/SFTP/VAN connectivity, 997/999 compliance testing, support, managed service and migration—all from one partner.',
  },
  {
    id: 'old-and-new',
    name: 'Old and new together',
    company: 'BizTalk, Cleo, Sterling & Modern Cloud',
    avatar: '/img/avatar-4.webp',
    rating: '5.0',
    quote:
      'We have deep production experience on BizTalk Server, Cleo, IBM Sterling B2B Integrator, and CData—older versions included. We keep legacy systems running and build what replaces them side by side.',
  },
];

export const PLATFORM_RATINGS = [
  { platform: 'BizTalk Server', rating: 'Orchestration', reviews: 'Including legacy environments', name: 'BizTalk Server' },
  { platform: 'Cleo', rating: 'MFT & EDI', reviews: 'B2B & managed file transfer', name: 'Cleo' },
  { platform: 'IBM Sterling', rating: 'High-Volume', reviews: 'B2B Integrator & TPM', name: 'IBM Sterling' },
  { platform: 'CData', rating: 'Connectivity', reviews: 'Cross-system data integration', name: 'CData' },
];

export const RECOGNITION_BADGES = [
  { title: '14 Years', subtitle: 'Logistics Only', org: 'Domain Focus' },
  { title: '400+ Engineers', subtitle: 'Logistics & EDI Bench', org: 'Capacity' },
  { title: '6 Service Lines', subtitle: 'EDI to AI & ESG', org: 'Capabilities' },
  { title: '10 EDI Areas', subtitle: 'Full Lifecycle', org: 'EDI Practice' },
  { title: '4 Core Platforms', subtitle: 'BizTalk, Cleo, Sterling, CData', org: 'Certified Stack' },
];

export const FAQ_ITEMS = [
  {
    q: 'What EDI platforms and standards does LogisticsStudio support?',
    a: 'We have deep production experience on BizTalk Server (including older versions), Cleo, IBM Sterling B2B Integrator, and CData. We handle X12 and other formats across Truckload & LTL (204, 990, 214, 210, 211), Ocean & Intermodal (300, 301, 304, 310, 315, 322), Rail & Customs (404, 309), Warehousing (940, 945, 943, 944, 947, 846, 861), Orders & Retail (850, 855, 860, 856, 830, 852), Finance (810, 812, 820), and Acknowledgments (997, 999, TA1).',
  },
  {
    q: 'How do you migrate off legacy BizTalk, Cleo, or in-house EDI without breaking live operations?',
    a: 'We list every trading partner, map, and connection you run, rebuild maps and partner profiles on the target platform, run old and new side by side, and move partners across in planned waves. That lowers risk without a big-bang cutover.',
  },
  {
    q: 'What engagement models do you offer?',
    a: 'You can work with us in three ways and move between them as your needs change: Project (fixed scope and timeline for a migration, batch of partner onboardings, or new integration), Dedicated Team (domain-experienced engineers working to your priorities), and Managed Service (we own your EDI operation, monitoring, and support under an ongoing agreement).',
  },
  {
    q: 'How does your 5-step delivery process work?',
    a: 'Most engagements follow five steps: 1) Discover (learn your operation, partners, systems, and pain points), 2) Plan (agree scope, priorities, timeline, and success metrics), 3) Build (deliver in short cycles), 4) Test and go live (test with partners and real data, then go live with close support), and 5) Support and improve.',
  },
  {
    q: 'Can you integrate EDI with our ERP, WMS, TMS, or REST/JSON APIs?',
    a: 'Yes. We build the integration layer between your EDI platform and business systems via database integrations, file drops, message queues, and APIs—including API-to-EDI bridges so partners offering only REST/JSON can trade seamlessly with EDI.',
  },
  {
    q: 'What technologies do you use for custom logistics software and AI?',
    a: 'Our strategy and build teams work in Java and Spring Boot, Python, Ruby on Rails, React, native mobile for iOS and Android, and Terraform for infrastructure as code. For AI & Data Science, we build forecasting and exception automation on your operational data, using platforms such as IBM watsonx where it fits.',
  },
];

export const EDI_DOCUMENTS_TABLE = [
  { area: 'Truckload and LTL', docs: '204 Load Tender, 990 Response to Load Tender, 214 Shipment Status, 210 Freight Invoice, 211 Bill of Lading' },
  { area: 'Ocean and intermodal', docs: '300 Booking Request, 301 Booking Confirmation, 304 Shipping Instructions, 310 Freight Receipt and Invoice, 315 Container Status, 322 Terminal Operations' },
  { area: 'Rail and customs', docs: '404 Rail Shipment Information, 309 Customs Manifest' },
  { area: 'Warehousing', docs: '940 Warehouse Shipping Order, 945 Warehouse Shipping Advice, 943 Stock Transfer Shipment Advice, 944 Stock Transfer Receipt Advice, 947 Inventory Adjustment, 846 Inventory Advice, 861 Receiving Advice' },
  { area: 'Orders and retail', docs: '850 Purchase Order, 855 PO Acknowledgment, 860 PO Change, 856 Advance Ship Notice, 830 Planning Schedule, 852 Product Activity' },
  { area: 'Finance', docs: '810 Invoice, 812 Credit/Debit Adjustment, 820 Payment and Remittance Advice' },
  { area: 'Acknowledgments', docs: '997 Functional Acknowledgment, 999 Implementation Acknowledgment, TA1 Interchange Acknowledgment' },
];

export const DESIGN_PROJECTS: DesignProject[] = [
  {
    slug: 'edi-control-tower-dashboard',
    title: 'EDI Transaction & 997/999 Control Tower',
    category: 'EDI Architecture',
    likes: 412,
    views: '18.4k',
    gradient: 'linear-gradient(135deg, #081c54 0%, #002ca0 55%, #1368f6 100%)',
    accent: '#1368f6',
    description: 'Real-time transaction monitoring, failed/stuck document alerts, and missing 997/999/TA1 acknowledgment tracking.',
    tags: ['EDI', 'Monitoring', '997 / 999'],
  },
  {
    slug: 'tms-load-tender-portal',
    title: 'TMS Load Tender (204) & Shipment Status (214) Portal',
    category: 'TMS / WMS',
    likes: 356,
    views: '14.2k',
    gradient: 'linear-gradient(135deg, #002ca0 0%, #1368f6 60%, #f2652f 100%)',
    accent: '#f2652f',
    description: 'Zero re-keying dispatch portal bridging X12 204/990/214/210 directly with carrier and 3PL workflows.',
    tags: ['TMS', '204 Load Tender', '214 Status'],
  },
  {
    slug: 'wms-asn-automation',
    title: 'WMS Warehouse Shipping (940/945) & ASN (856) Engine',
    category: 'TMS / WMS',
    likes: 289,
    views: '11.9k',
    gradient: 'linear-gradient(135deg, #081c54 0%, #002ca0 70%, #edad4f 100%)',
    accent: '#edad4f',
    description: 'Automated split shipments, partial receipts, and inventory adjustments (947/846) synced with warehouse floor systems.',
    tags: ['WMS', '940 / 945', '856 ASN'],
  },
  {
    slug: 'biztalk-to-cloud-migration',
    title: 'BizTalk & Cleo Side-by-Side Migration Blueprint',
    category: 'Modernization',
    likes: 334,
    views: '15.1k',
    gradient: 'linear-gradient(135deg, #081c54 0%, #1368f6 55%, #002ca0 100%)',
    accent: '#1368f6',
    description: 'Wave-based partner migration from legacy BizTalk Server and ageing VANs to direct AS2/SFTP and cloud APIs.',
    tags: ['BizTalk', 'Cleo', 'Migration'],
  },
  {
    slug: 'watsonx-freight-forecasting',
    title: 'AI Freight Volume & Exception Forecasting (IBM watsonx)',
    category: 'AI & Forecasting',
    likes: 478,
    views: '22.6k',
    gradient: 'linear-gradient(135deg, #081c54 0%, #002ca0 45%, #eb3d4a 100%)',
    accent: '#eb3d4a',
    description: 'Predictive exception detection and lane capacity forecasting built on live EDI, TMS, and WMS operational streams.',
    tags: ['AI', 'IBM watsonx', 'Forecasting'],
  },
  {
    slug: 'supply-chain-emissions-tracker',
    title: 'Supply Chain Emissions & Route Optimization Console',
    category: 'Sustainability',
    likes: 245,
    views: '9.8k',
    gradient: 'linear-gradient(135deg, #002ca0 0%, #1368f6 55%, #edad4f 100%)',
    accent: '#edad4f',
    description: 'Capturing emissions telemetry and partner EDI metrics to meet shipper sustainability reporting targets.',
    tags: ['Sustainability', 'Telematics', 'ESG'],
  },
];

export const TECHNOLOGIES: TechItem[] = [
  {
    slug: 'biztalk-server',
    name: 'BizTalk Server',
    category: 'EDI Platform',
    tagline: 'Integration and orchestration, including older BizTalk environments',
    description: 'Deep production experience maintaining, mapping, and migrating legacy and modern Microsoft BizTalk Server environments that logistics companies rely on.',
    useCases: ['X12 Mapping & Orchestration', 'Legacy Environment Support', 'Phased Cloud Migration'],
  },
  {
    slug: 'cleo',
    name: 'Cleo',
    category: 'EDI Platform',
    tagline: 'B2B and EDI integration, managed file transfer',
    description: 'End-to-end partner onboarding, AS2/SFTP/MFT setup, map maintenance, and platform modernization on Cleo.',
    useCases: ['Managed File Transfer', 'Trading Partner Onboarding', 'API-to-EDI Bridges'],
  },
  {
    slug: 'ibm-sterling',
    name: 'IBM Sterling B2B Integrator',
    category: 'EDI Platform',
    tagline: 'High-volume B2B and EDI processing, trading partner management',
    description: 'Enterprise-scale B2B integration, custom business processes, high-throughput mapping, and partner compliance.',
    useCases: ['High-Volume 3PL EDI', 'Trading Partner Management', 'Retailer Compliance'],
  },
  {
    slug: 'cdata',
    name: 'CData',
    category: 'EDI Platform',
    tagline: 'Connectivity and data integration across systems and formats',
    description: 'Connecting EDI streams with ERP, WMS, TMS, databases, and modern REST/JSON APIs.',
    useCases: ['ERP / WMS / TMS Bridges', 'Database & File Connectors', 'REST/JSON Integration'],
  },
  {
    slug: 'java-spring-boot',
    name: 'Java & Spring Boot',
    category: 'Backend',
    tagline: 'High-throughput logistics platforms, TMS/WMS backends, and APIs',
    description: 'Used by our Strategy & Development teams to build resilient enterprise freight, warehousing, and integration backends.',
    useCases: ['Custom TMS / WMS Core', 'API-to-EDI Gateways', 'High-Load Microservices'],
  },
  {
    slug: 'python-ibm-watsonx',
    name: 'Python & IBM watsonx',
    category: 'AI & Cloud',
    tagline: 'Applied AI, forecasting, exception detection, and automation',
    description: 'Turning operational data from EDI, TMS, and WMS into predictive models and automated exception handling.',
    useCases: ['Volume Forecasting', 'Exception Pattern Detection', 'Automated Data Pipelines'],
  },
  {
    slug: 'react-mobile',
    name: 'React & Native Mobile (iOS / Android)',
    category: 'Frontend & Mobile',
    tagline: 'Customer portals, driver apps, and operational dashboards',
    description: 'Intuitive interfaces for shippers, dispatchers, warehouse operators, and last-mile carriers.',
    useCases: ['Shipper & 3PL Portals', 'Last-Mile Driver Apps', 'EDI Monitoring Consoles'],
  },
  {
    slug: 'ruby-on-rails-terraform',
    name: 'Ruby on Rails & Terraform',
    category: 'AI & Cloud',
    tagline: 'Rapid product delivery with Infrastructure as Code',
    description: 'Combining fast product iteration with reproducible, secure cloud infrastructure managed in Terraform.',
    useCases: ['Rapid Logistics MVPs', 'Infrastructure as Code', 'Zero-Downtime Cutovers'],
  },
];

export const EXPERTISE_AREAS: ExpertiseItem[] = [
  {
    slug: '3pls-freight-forwarders',
    name: '3PLs & Freight Forwarders',
    tagline: 'Trading seamlessly with 40 to 400+ partners',
    description: 'Every partner has its own spec, connection preference, and SLA. We handle the entire EDI lifecycle plus custom portals and AI forecasting.',
    solutions: ['Multi-Partner EDI Onboarding', '204 / 990 / 214 / 210 Automation', 'Ocean (300–322) & Customs (309)'],
    stats: '14 years logistics focus',
  },
  {
    slug: 'warehouse-operators',
    name: 'Warehouse Operators',
    tagline: 'Real-time 940, 945, 947, and 846 WMS integration',
    description: 'Eliminate manual re-keying between EDI and your WMS—handling split shipments, partial receipts, and inventory adjustments automatically.',
    solutions: ['940 / 945 Warehouse Shipping', '846 / 947 Inventory Sync', '856 ASN Compliance'],
    stats: 'Zero manual re-keying',
  },
  {
    slug: 'truckload-ltl-carriers',
    name: 'Truckload, LTL & Last Mile Carriers',
    tagline: 'Fast load tender response, live status, and clean freight billing',
    description: 'Automated 204 Load Tenders, 990 responses, 214 shipment status updates, 211 Bills of Lading, and 210 Freight Invoices.',
    solutions: ['204 / 990 Tender Automation', '214 Real-Time Tracking', '210 / 810 Billing Integration'],
    stats: '400+ domain engineers',
  },
  {
    slug: 'retail-supply-chain',
    name: 'Orders, Retail & Finance Compliance',
    tagline: 'Chargeback-free 850, 856 ASN, and 810 Invoice execution',
    description: 'Strict syntax validation, 997/999/TA1 acknowledgment tracking, and end-to-end testing against retailer implementation guides.',
    solutions: ['850 / 855 / 860 Order Flows', '856 ASN & 810 Invoicing', '997 / 999 / TA1 Compliance'],
    stats: '100% tested against specs',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'edi-strategy-assessment-guide',
    title: 'When Your EDI Grows One Partner at a Time: Running an EDI Assessment',
    category: 'EDI Services',
    date: 'Nov 2025',
    readTime: '6 min read',
    author: 'LogisticsStudio EDI Practice',
    authorRole: 'EDI Architecture Team',
    excerpt:
      'How to audit trading partners, error rates, manual workarounds, and VAN charges before a major customer go-live or key engineer departure.',
    content: [
      'Most EDI problems stay hidden until a big customer goes live or a key engineer leaves. When EDI grows one partner at a time, maps become fragile and VAN fees quietly balloon.',
      'A structured EDI assessment inventories every trading partner, document type, map, and connection you run—delivering a clear roadmap of what to keep, what to fix first, and where direct AS2 or SFTP can cut VAN spend.',
    ],
  },
  {
    slug: 'phased-biztalk-cleo-migration',
    title: 'Migrating Off Legacy BizTalk Server & Cleo Without Breaking Live Trading',
    category: 'Modernization',
    date: 'Oct 2025',
    readTime: '7 min read',
    author: 'LogisticsStudio Modernization Team',
    authorRole: 'Integration Architects',
    excerpt:
      'Why running old and new platforms side by side and migrating partners in planned waves eliminates big-bang cutover risk.',
    content: [
      'Legacy EDI is often the riskiest system a logistics company runs, because everything depends on it and few people still understand older BizTalk or in-house scripts.',
      'By rebuilding maps and partner profiles on the target platform, running old and new side by side, and moving partners in waves, you modernize safely without disrupting live shipments.',
    ],
  },
  {
    slug: 'eliminating-rekeying-wms-tms',
    title: 'Stopping Manual Re-Keying: Integrating EDI with Your ERP, WMS, and TMS',
    category: 'TMS / WMS',
    date: 'Sep 2025',
    readTime: '5 min read',
    author: 'LogisticsStudio Engineering',
    authorRole: 'Systems Integration',
    excerpt:
      'How message queues, database connectors, and API-to-EDI bridges ensure ASNs and load tenders land automatically.',
    content: [
      'EDI only saves money if the data lands in the right system automatically. Manual entry brings back the delays and errors EDI was meant to remove.',
      'Whether your partners send X12 or REST/JSON, an integration layer with API-to-EDI bridges keeps every system synchronized in real time.',
    ],
  },
  {
    slug: 'applied-ai-freight-warehousing',
    title: 'From Reporting to Prediction: Applied AI & IBM watsonx in Freight Operations',
    category: 'AI & Data Science',
    date: 'Aug 2025',
    readTime: '6 min read',
    author: 'LogisticsStudio AI Practice',
    authorRole: 'Data Science Team',
    excerpt:
      'Using the operational data already flowing through EDI, TMS, and WMS for forecasting and exception automation.',
    content: [
      'Logistics produces huge amounts of operational data that rarely gets used beyond after-the-fact reporting.',
      'Starting with your existing EDI, TMS, and WMS streams, forecasting and anomaly-detection models catch exceptions early and reduce repetitive manual triage.',
    ],
  },
];

export const ALL_SERVICES: ServiceItem[] = [
  {
    slug: 'edi-services',
    title: 'EDI Services (Full Lifecycle)',
    category: 'EDI Services',
    description:
      'Every part of EDI—planning, onboarding, mapping, integration, connectivity, testing, support, full management, and modernization—on the platforms you already run.',
    whoItsFor: '3PLs, freight forwarders, carriers, and warehouse operators trading high-volume EDI with 40 to 400+ partners.',
    howWeDeliver: [
      'Strategy & assessment of partners, maps, VAN charges, and error rates',
      'End-to-end partner onboarding, X12 mapping, and ERP/WMS/TMS integration',
      'AS2, SFTP/FTPS, VAN, API connectivity, 997/999 compliance, and 24/7 support',
    ],
    whyItMatters: 'Most providers handle one piece of EDI. We handle the entire lifecycle under one roof so shipments and invoices never stall.',
    deliverables: ['EDI Assessment & Roadmap', 'Partner Onboarding & Maps', '24/7 Monitoring or Managed EDI'],
    timeline: '2 weeks – Ongoing',
    startingPrice: 'Project / Managed',
  },
  {
    slug: 'edi-strategy-assessment',
    title: '1. EDI Strategy & Assessment',
    category: 'EDI Services',
    description: 'A review of how your EDI works today, and a plan for where it should go.',
    whoItsFor: 'Companies whose EDI has grown one partner at a time and now feels fragile, expensive, or hard to change—or companies choosing/replacing a platform.',
    howWeDeliver: [
      'List every trading partner, document type, map, and connection you run',
      'Audit error rates, manual workarounds, VAN charges, and platform licences',
      'Deliver a written assessment covering what to keep, what to fix first, and VAN/platform options',
    ],
    whyItMatters: 'Most EDI problems are hidden until a big customer goes live or a key engineer leaves. An assessment shows the risk and cost before either happens.',
    deliverables: ['Partner & Map Inventory', 'VAN & Licence Cost Audit', 'Prioritized Modernization Plan'],
    timeline: '2–4 weeks',
    startingPrice: 'Fixed Scope',
  },
  {
    slug: 'trading-partner-onboarding',
    title: '2. Trading Partner Onboarding',
    category: 'EDI Services',
    description: 'Connecting a new trading partner, from first contact through testing, certification, and go-live.',
    whoItsFor: 'Companies adding carriers, shippers, vendors, retailers, or 3PLs without disturbing live partners.',
    howWeDeliver: [
      'Collect partner implementation guide and agree on documents, versions, and timing',
      'Set up partner profile, IDs, qualifiers, and AS2/SFTP/VAN/API connection with certificates',
      'Build or adapt maps, run test cycles with real-world data until sign-off, and monitor go-live',
    ],
    whyItMatters: 'A slow onboarding delays revenue from a new customer; a rushed one creates chargebacks from day one.',
    deliverables: ['Partner Profile & Connectivity', 'Tested Document Maps', 'Production Go-Live Sign-Off'],
    timeline: '1–3 weeks per partner',
    startingPrice: 'Per Partner / Batch',
  },
  {
    slug: 'edi-mapping-translation',
    title: '3. EDI Mapping & Translation',
    category: 'EDI Services',
    description: 'Building and maintaining the maps that turn a partner’s EDI into data your systems understand, and vice versa.',
    whoItsFor: 'Companies needing new maps, updates when a partner changes its spec, or cleanup of ageing maps.',
    howWeDeliver: [
      'Write and test maps daily in BizTalk Server, Cleo, IBM Sterling B2B Integrator, and CData',
      'Test edge cases including split shipments, partial receipts, and multi-stop loads',
      'Document every map so your team isn’t dependent on one person’s memory',
    ],
    whyItMatters: 'EDI is strict about format, sequence, and acknowledgment. A map that is almost right still gets rejected.',
    deliverables: ['Production X12 Maps', 'Edge-Case Test Results', 'Full Map Documentation'],
    timeline: '1–4 weeks',
    startingPrice: 'Project / Retainer',
  },
  {
    slug: 'edi-erp-wms-tms-integration',
    title: '4. EDI Integration with ERP, WMS & TMS',
    category: 'EDI Services',
    description: 'Connecting EDI to the systems that actually run your operation, so documents flow in and out with no re-keying.',
    whoItsFor: 'Companies where an ASN or load tender still arrives as EDI and gets typed into the WMS or TMS by hand, or companies changing ERP/WMS/TMS.',
    howWeDeliver: [
      'Build database and file integrations, message queues, and APIs between EDI and business systems',
      'Create API-to-EDI bridges so REST/JSON partners trade seamlessly with EDI processes',
    ],
    whyItMatters: 'EDI only saves money if data lands in the right system automatically without manual delays or errors.',
    deliverables: ['ERP/WMS/TMS Connectors', 'API-to-EDI Bridges', 'Automated Data Flows'],
    timeline: '4–10 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'edi-communication-connectivity',
    title: '5. Communication & Connectivity',
    category: 'EDI Services',
    description: 'Setting up and running the secure connections EDI travels over.',
    whoItsFor: 'Any company exchanging EDI with partners that each insist on a different connection method.',
    howWeDeliver: [
      'AS2 with certificate management and MDN receipts',
      'SFTP and FTPS with key management and folder conventions per partner',
      'VAN mailbox setup, VAN-to-direct migration, APIs/HTTPS, and Cleo MFT',
    ],
    whyItMatters: 'A certificate expiring on a Friday night can stop every shipment to a major customer. We track expiry dates and renewals for you.',
    deliverables: ['AS2 / SFTP / VAN Setup', 'Certificate Expiry Tracking', 'MFT Configuration'],
    timeline: '1–2 weeks',
    startingPrice: 'Project / Managed',
  },
  {
    slug: 'edi-testing-certification',
    title: '6. Testing, Certification & Compliance',
    category: 'EDI Services',
    description: 'Proving that every document meets the partner’s rules before it reaches production, and keeping it compliant.',
    whoItsFor: 'Companies facing partner certification, retailer compliance programmes, or chargebacks for late or wrong ASNs and invoices.',
    howWeDeliver: [
      'Validate syntax and structure against the partner’s implementation guide',
      'Manage 997, 999, and TA1 acknowledgments so nothing is assumed to have arrived',
      'Run end-to-end tests with realistic awkward cases and maintain reusable test scripts',
    ],
    whyItMatters: 'Compliance failures cost money directly through chargebacks and fines, and erode partner goodwill.',
    deliverables: ['Syntax & Spec Validation', '997/999/TA1 Tracking', 'Reusable Test Scripts'],
    timeline: '1–3 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'edi-support-monitoring',
    title: '7. EDI Support & Monitoring',
    category: 'EDI Services',
    description: 'Day-to-day support for live EDI—watching transactions, catching failures, and fixing them.',
    whoItsFor: 'Companies running live EDI that need someone keeping documents moving and solving problems before customers notice.',
    howWeDeliver: [
      'Transaction monitoring with alerts for failed, stuck, or missing documents',
      'Error/exception handling, reprocessing, root cause analysis, and missing acknowledgment follow-up',
      'Small map/profile updates and regular volume, error-rate, and partner performance reports',
    ],
    whyItMatters: 'A failed EDI document stops orders, delays invoices, and strains partner relationships.',
    deliverables: ['Proactive Alerts & Triage', 'Root Cause Analysis', 'Volume & SLA Reporting'],
    timeline: 'Ongoing',
    startingPrice: 'Monthly Support',
  },
  {
    slug: 'managed-edi-services',
    title: '8. Managed EDI Services',
    category: 'EDI Services',
    description: 'We run your entire EDI operation as an outsourced service.',
    whoItsFor: 'Companies that want EDI to work reliably without hiring, training, and retaining a specialist in-house team.',
    howWeDeliver: [
      'Full ownership of onboarding, mapping, connectivity, monitoring, and support under one agreement',
      'Named team that knows your partners, regular reporting, and a single point of contact',
    ],
    whyItMatters: 'EDI skills are hard to hire and harder to keep. Managed EDI removes single-person risk and makes costs predictable.',
    deliverables: ['Full EDI Operations', 'Named Specialist Team', 'Fixed Monthly / Per-Partner Model'],
    timeline: 'Ongoing',
    startingPrice: 'Managed Agreement',
  },
  {
    slug: 'edi-migration-modernization',
    title: '9. EDI Migration & Modernization',
    category: 'EDI Services',
    description: 'Moving EDI from old platforms, ageing VAN arrangements, or home-grown scripts to a modern setup without breaking live trading.',
    whoItsFor: 'Companies on older BizTalk Server versions, legacy Cleo or Sterling installs, or in-house EDI code.',
    howWeDeliver: [
      'Inventory existing maps and profiles, rebuild on the target platform, and run old and new side by side',
      'Migrate partners in planned waves—platform upgrades, cloud moves, VAN-to-AS2/SFTP, or adding APIs',
    ],
    whyItMatters: 'A phased migration lowers legacy risk without a dangerous big-bang cutover.',
    deliverables: ['Side-by-Side Parallel Run', 'Wave Migration Execution', 'Modernized Cloud EDI'],
    timeline: '3–6 months',
    startingPrice: 'Project',
  },
  {
    slug: 'strategy-development',
    title: 'Strategy & Development',
    category: 'Strategy & Development',
    description: 'Technology planning and custom software for logistics operations, from roadmap and architecture through to build.',
    whoItsFor: '3PL, freight, and warehousing companies planning a new platform, customer portal, or major technology investment.',
    howWeDeliver: [
      'Logistics-experienced architects work directly with our build teams so plan and execution stay aligned',
      'Build in Java & Spring Boot, Python, Ruby on Rails, React, native iOS/Android, and Terraform',
    ],
    whyItMatters: 'When strategy and build are separate firms, context gets lost in handover. One team owns and delivers what was planned.',
    deliverables: ['Tech Roadmap & Architecture', 'Custom Web & Mobile Apps', 'Terraform Cloud IaC'],
    timeline: '2–6+ months',
    startingPrice: 'Project / Dedicated Team',
  },
  {
    slug: 'dedicated-teams',
    title: 'Dedicated Teams / Staff Augmentation',
    category: 'Dedicated Teams',
    description: 'Experienced engineers who already understand logistics, working as part of your team.',
    whoItsFor: 'Logistics companies needing more engineering capacity quickly without spending months teaching what an ASN or load tender is.',
    howWeDeliver: [
      'Draw from our 400-engineer bench built over 14 years in logistics',
      'Add a single specialist or a full team with its own lead, scaling capacity as workload changes',
    ],
    whyItMatters: 'Domain-experienced engineers are productive from the first sprint.',
    deliverables: ['Domain-Vetted Engineers', 'Flexible Team Scaling', 'Seamless Sprint Integration'],
    timeline: 'Ongoing',
    startingPrice: 'Monthly Allocation',
  },
  {
    slug: 'ai-data-science',
    title: 'AI & Data Science',
    category: 'AI & Data Science',
    description: 'Applied AI and data science for freight and warehouse operations.',
    whoItsFor: 'Freight forwarders and warehouse operators moving from reacting to problems to predicting them.',
    howWeDeliver: [
      'Start with operational data already flowing through EDI, TMS, and WMS',
      'Build forecasting, pattern/exception detection, and automation models using platforms such as IBM watsonx',
    ],
    whyItMatters: 'Using operational data beyond basic reporting means fewer surprises, better planning, and less repetitive manual work.',
    deliverables: ['Forecasting Models', 'Exception Automation', 'IBM watsonx Pipelines'],
    timeline: '6–12 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'legacy-migration-modernization',
    title: 'Legacy Migration & Modernization',
    category: 'Modernization',
    description: 'Moving from ageing applications and integration platforms to modern technology without disrupting live operations.',
    whoItsFor: 'Companies running core operations on older BizTalk, Cleo, or in-house systems that are expensive to maintain.',
    howWeDeliver: [
      'Migrate in phases, running old and new side by side across BizTalk Server, Cleo, and IBM Sterling',
      'Switch over only when the new system is proven so live trading partners are never put at risk',
    ],
    whyItMatters: 'Waiting on legacy systems gets costlier each year as skills disappear; a planned migration is safer than an emergency one.',
    deliverables: ['Legacy System Audit', 'Parallel Side-by-Side Run', 'Zero-Downtime Cutover'],
    timeline: '3–6 months',
    startingPrice: 'Project',
  },
  {
    slug: 'supply-chain-sustainability',
    title: 'Supply Chain Sustainability',
    category: 'Sustainability',
    description: 'Technology that helps logistics companies meet their sustainability commitments.',
    whoItsFor: 'Logistics companies with emissions targets, customer sustainability requirements, or reporting obligations.',
    howWeDeliver: [
      'Emissions data capture and reporting tailored to shipper requirements',
      'Route and load optimisation plus pulling sustainability data from partner EDI and telematics',
    ],
    whyItMatters: 'Shippers increasingly choose logistics partners on sustainability performance; reliable data is becoming a commercial requirement.',
    deliverables: ['Emissions Capture & Reporting', 'Route & Load Optimisation', 'EDI & Telematics Sync'],
    timeline: '6–12 weeks',
    startingPrice: 'Project',
  },
];
