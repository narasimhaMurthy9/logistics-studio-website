export interface ServiceItem {
  slug: string;
  title: string;
  category: 'Freight Operations' | 'Finance & Back Office' | 'Conversation & Insight' | 'Build & Automate' | 'Engineering & Integration';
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
    category: 'Freight Operations',
    href: '/services/loadboard-management-agent',
    items: [
      { label: ' Loadboard Management Agent', href: '/services/loadboard-management-agent' },
      { label: ' Email-to-Order Agent', href: '/services/email-to-order-agent' },
      { label: ' Intelligent Pricing Engine', href: '/services/intelligent-pricing-engine' },
      { label: ' Tracking & Exception Management', href: '/services/tracking-exception-management' },
    ],
  },
  {
    category: 'Finance & Conversation',
    href: '/services/invoice-processing-agent',
    items: [
      { label: ' Invoice Processing Agent', href: '/services/invoice-processing-agent' },
      { label: ' BOL, POD & Document Agent', href: '/services/bol-pod-document-agent' },
      { label: ' Chat Bot', href: '/services/chat-bot' },
      { label: ' Analytics on the Fly', href: '/services/analytics-on-the-fly' },
      { label: ' Voice Agents', href: '/services/voice-agents' },
    ],
  },
  {
    category: 'Build & Automate',
    href: '/services/agentic-ai-solutions',
    items: [
      { label: ' RPA & Workflow Automation', href: '/services/rpa-workflow-automation' },
      { label: ' Model Training & Document Processing', href: '/services/model-training-document-processing' },
      { label: ' Agentic AI Solutions', href: '/services/agentic-ai-solutions' },
    ],
  },
  {
    category: 'Engineering & Integration',
    href: '/services/integration-edi',
    items: [
      { label: 'Enterprise Solutions (TMS, APIs, Web)', href: '/services/enterprise-solutions' },
      { label: 'Integration & EDI', href: '/services/integration-edi' },
      { label: 'Mobile Development (iOS / Android)', href: '/services/mobile-development' },
      { label: 'Technology & Support', href: '/services/technology-support' },
    ],
  },
];

export const HOME_GOAL_CARDS = [
  {
    number: '01',
    title: 'Automate loadboard management, email-to-order intake, intelligent pricing, and exception tracking with AI agents',
    href: '/services/loadboard-management-agent',
  },
  {
    number: '02',
    title: 'Process freight invoices, BOLs, and PODs automatically without manual re-keying',
    href: '/services/invoice-processing-agent',
  },
  {
    number: '03',
    title: 'Build TMS modules, EDI/API integrations, mobile apps, and 24/7 production support around your systems',
    href: '/services/integration-edi',
  },
];

export const HOME_DESIGN_ITEMS = [
  {
    title: 'Freight Operations',
    description:
      'Loads, orders, rates and shipment visibility, handled by agents — including Loadboard Management Agent (1), Email-to-Order Agent (2), Intelligent Pricing Engine (3), and Tracking & Exception Management (5).',
    imageLight: `${import.meta.env.BASE_URL}img/home/ai-freight-ops.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/ai-freight-ops.svg`,
    href: '/services/loadboard-management-agent',
  },
  {
    title: 'Finance & Back Office',
    description:
      'Invoices and shipping documents, processed without re-keying — powered by our Invoice Processing Agent (4A) and BOL, POD & Document Agent (4B).',
    imageLight: `${import.meta.env.BASE_URL}img/home/ai-finance-backoffice.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/ai-finance-backoffice.svg`,
    href: '/services/invoice-processing-agent',
  },
  {
    title: 'Conversation & Insight',
    description:
      'Instant answers, analytics and calls for teams and customers — combining Chat Bot (6), Analytics on the Fly (7), and Voice Agents (8).',
    imageLight: `${import.meta.env.BASE_URL}img/home/ai-conversation-insight.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/ai-conversation-insight.svg`,
    href: '/services/chat-bot',
  },
  {
    title: 'Build & Automate',
    description:
      'Workflow automation, custom AI models and agentic AI — covering RPA & Workflow Automation (9), Model Training & Document Processing (10), and Agentic AI Solutions (11).',
    imageLight: `${import.meta.env.BASE_URL}img/home/ai-build-automate.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/ai-build-automate.svg`,
    href: '/services/agentic-ai-solutions',
  },
];

export const HOME_DEV_ITEMS = [
  {
    title: 'Enterprise Solutions',
    description:
      'TMS modules, APIs, web apps, and document workflows engineered specifically for 3PLs, freight brokers, and carriers.',
    imageLight: `${import.meta.env.BASE_URL}img/home/eng-enterprise-solutions.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/eng-enterprise-solutions.svg`,
    href: '/services/enterprise-solutions',
  },
  {
    title: 'Integration & EDI',
    description:
      'End-to-end EDI, TMS, and API connectivity across X12, AS2, SFTP, BizTalk, Cleo, IBM Sterling, and CData.',
    imageLight: `${import.meta.env.BASE_URL}img/home/eng-integration-edi.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/eng-integration-edi.svg`,
    href: '/services/integration-edi',
  },
  {
    title: 'Mobile Development',
    description:
      'Native Android, iOS, and cross-platform driver, carrier, and warehouse mobile applications.',
    imageLight: `${import.meta.env.BASE_URL}img/home/eng-mobile-dev.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/eng-mobile-dev.svg`,
    href: '/services/mobile-development',
  },
  {
    title: 'Technology & Support',
    description:
      'Production support, proactive EDI/system monitoring, and custom AI tooling built around your operations.',
    imageLight: `${import.meta.env.BASE_URL}img/home/eng-tech-support.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/eng-tech-support.svg`,
    href: '/services/technology-support',
  },
];

export const HOME_MAINTENANCE_ITEMS = [
  {
    title: 'Legacy Migration & Modernization',
    description:
      'Move off older BizTalk Server, Cleo, Sterling, or home-grown EDI scripts in planned waves—running old and new side by side so live trading partners are never put at risk.',
    imageLight: `${import.meta.env.BASE_URL}img/home/plat-legacy-migration.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/plat-legacy-migration.svg`,
    href: '/services/legacy-migration-modernization',
  },
  {
    title: 'Platforms & X12 Standards',
    description:
      'Deep production experience across BizTalk Server, Cleo, IBM Sterling B2B Integrator, and CData—covering Truckload/LTL (204, 214, 210), Ocean (300–322), Warehousing (940, 945, 846), and Retail (850, 856, 810).',
    imageLight: `${import.meta.env.BASE_URL}img/home/plat-x12-standards.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/plat-x12-standards.svg`,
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
    imageLight: `${import.meta.env.BASE_URL}img/home/case-edi-services.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/case-edi-services.svg`,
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
    imageLight: `${import.meta.env.BASE_URL}img/home/case-wms-tms-integration.jpg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/case-wms-tms-integration.jpg`,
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
    imageLight: `${import.meta.env.BASE_URL}img/home/case-legacy-migration.jpg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/case-legacy-migration.jpg`,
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
    imageLight: `${import.meta.env.BASE_URL}img/home/case-ai-forecasting.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/case-ai-forecasting.svg`,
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
    avatar: `${import.meta.env.BASE_URL}img/avatar-1.webp`,
    rating: '5.0',
    quote:
      'We don’t split our attention across banking, retail and healthcare. Everything we’ve learned over 14 years has come from logistics—serving 3PLs, freight forwarders, warehouse operators, and last mile carriers.',
  },
  {
    id: 'domain-engineers',
    name: '400 engineers who know the domain',
    company: 'Productive From Sprint One',
    avatar: `${import.meta.env.BASE_URL}img/avatar-2.webp`,
    rating: '5.0',
    quote:
      'Our people understand freight, warehousing and EDI as well as they understand code. They already know how a 204 load tender, an 856 ASN, or a 210 freight invoice moves through your business.',
  },
  {
    id: 'whole-lifecycle',
    name: 'The whole EDI lifecycle under one roof',
    company: 'Strategy to 24/7 Managed EDI',
    avatar: `${import.meta.env.BASE_URL}img/avatar-3.webp`,
    rating: '5.0',
    quote:
      'Strategy, partner onboarding, mapping, ERP/WMS/TMS integration, AS2/SFTP/VAN connectivity, 997/999 compliance testing, support, managed service and migration—all from one partner.',
  },
  {
    id: 'old-and-new',
    name: 'Old and new together',
    company: 'BizTalk, Cleo, Sterling & Modern Cloud',
    avatar: `${import.meta.env.BASE_URL}img/avatar-4.webp`,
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
    slug: 'loadboard-management-agent',
    title: '1. Loadboard Management Agent',
    category: 'Freight Operations',
    description: 'Intelligent loadboard management agent automating searching, posting, monitoring, and managing available loads.',
    whoItsFor: 'Freight brokers, 3PLs, and dispatch teams managing loads across multiple loadboards manually.',
    howWeDeliver: [
      'Automated load search and identification based on lane and equipment rules',
      'Automated load posting, updates, and capacity monitoring across supported loadboards',
      'Direct sync into your TMS to eliminate repetitive loadboard work',
    ],
    whyItMatters: 'Reduces manual effort and prevents missed freight opportunities caused by delayed load updates.',
    deliverables: ['Loadboard Connectors', 'Matching Rules Engine', 'TMS Sync'],
    timeline: '3–6 weeks',
    startingPrice: 'Project / AI Module',
  },
  {
    slug: 'email-to-order-agent',
    title: '2. Email-to-Order Agent',
    category: 'Freight Operations',
    description: 'Extracts load tenders, shipment details, and customer orders directly from emails and attachments into your TMS.',
    whoItsFor: 'Brokers and 3PL operations teams receiving high volumes of unstructured order emails and PDFs.',
    howWeDeliver: [
      'LLM + OCR extraction of pickup/delivery locations, dates, commodities, and rates',
      'Validation against customer master data and automatic TMS order creation',
    ],
    whyItMatters: 'Cuts order entry time from minutes to seconds and eliminates manual transcription errors.',
    deliverables: ['Email Ingestion Pipeline', 'Structured Order Parser', 'TMS Order API'],
    timeline: '3–5 weeks',
    startingPrice: 'Project / AI Module',
  },
  {
    slug: 'intelligent-pricing-engine',
    title: '3. Intelligent Pricing Engine',
    category: 'Freight Operations',
    description: 'AI-driven freight rate quoting and margin optimization using historical lanes, market indices, and carrier capacity.',
    whoItsFor: 'Freight brokers and 3PL pricing desks needing fast, accurate quotes across spot and contract lanes.',
    howWeDeliver: [
      'Analyze historical win/loss rates, lane seasonality, and live carrier quotes',
      'Expose instant rate recommendations inside your TMS or quoting portal',
    ],
    whyItMatters: 'Improves quote turnaround speed and protects margins on volatile freight lanes.',
    deliverables: ['Pricing ML Model', 'Lane Analytics', 'Quote API Integration'],
    timeline: '4–8 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'tracking-exception-management',
    title: '5. Tracking & Exception Management',
    category: 'Freight Operations',
    description: 'Proactive shipment visibility agent monitoring ELD, EDI 214, and carrier updates to flag delays early.',
    whoItsFor: 'Operations teams managing high shipment volumes who want to spot exceptions before customers call.',
    howWeDeliver: [
      'Aggregate EDI 214, telematics, and carrier portal status updates in real time',
      'Trigger automated alerts and exception workflows for late pickups, detention, or missed check-calls',
    ],
    whyItMatters: 'Moves teams from reactive firefighting to proactive exception resolution.',
    deliverables: ['Real-Time Visibility Feed', 'Exception Rules & Alerts', 'Customer Notifications'],
    timeline: '4–6 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'invoice-processing-agent',
    title: '4A. Invoice Processing Agent',
    category: 'Finance & Back Office',
    description: 'Automates carrier and customer freight invoice capture, 3-way matching, accessorial checks, and ERP posting.',
    whoItsFor: 'Logistics back-office and AP/AR teams buried in carrier invoices and rate confirmations.',
    howWeDeliver: [
      'Extract line items, fuel surcharges, and detention charges from PDFs and EDI 210',
      'Match against rate confirmations and BOLs, flagging discrepancies automatically',
    ],
    whyItMatters: 'Eliminates manual re-keying, catches billing errors, and speeds up settlement.',
    deliverables: ['Invoice OCR & Extraction', '3-Way Audit Engine', 'ERP / Accounting Sync'],
    timeline: '3–6 weeks',
    startingPrice: 'Project / AI Module',
  },
  {
    slug: 'bol-pod-document-agent',
    title: '4B. BOL, POD & Document Agent',
    category: 'Finance & Back Office',
    description: 'Classifies, extracts, and validates Bills of Lading, Proofs of Delivery, and customs paperwork automatically.',
    whoItsFor: '3PLs, carriers, and warehouses processing thousands of driver-uploaded or emailed shipping documents.',
    howWeDeliver: [
      'Automated document classification (BOL, POD, lumper receipts, customs forms)',
      'Signature/damage detection and instant attachment to the matching load in TMS/WMS',
    ],
    whyItMatters: 'Accelerates invoicing cycles by ensuring clean PODs are indexed the moment freight delivers.',
    deliverables: ['Document Classifier', 'Field Extraction', 'TMS/WMS Indexing'],
    timeline: '3–5 weeks',
    startingPrice: 'Project / AI Module',
  },
  {
    slug: 'chat-bot',
    title: '6. Chat Bot',
    category: 'Conversation & Insight',
    description: 'Context-aware AI assistant giving internal teams and customers instant answers on loads, rates, and documents.',
    whoItsFor: 'Brokers, dispatchers, and customer support teams answering repetitive status and policy questions.',
    howWeDeliver: [
      'Connect securely to your TMS, WMS, and document store with role-based permissions',
      'Deploy inside Slack, Teams, or your customer web portal',
    ],
    whyItMatters: 'Reduces internal support tickets and gives shippers instant self-service visibility.',
    deliverables: ['RAG / Tool-Calling Assistant', 'TMS/WMS Connectors', 'Web & Slack UI'],
    timeline: '3–5 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'analytics-on-the-fly',
    title: '7. Analytics on the Fly',
    category: 'Conversation & Insight',
    description: 'Natural-language operational analytics turning live TMS, WMS, and EDI data into instant charts and answers.',
    whoItsFor: 'Logistics leaders and ops managers tired of waiting days for custom BI reports.',
    howWeDeliver: [
      'Query operational databases safely using natural language with verified SQL generation',
      'Deliver instant lane margin, on-time performance, and carrier scorecard views',
    ],
    whyItMatters: 'Puts real-time operational intelligence in every manager’s hands.',
    deliverables: ['NL-to-SQL Engine', 'Executive Dashboards', 'Scheduled Summaries'],
    timeline: '4–6 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'voice-agents',
    title: '8. Voice Agents',
    category: 'Conversation & Insight',
    description: 'AI voice agents handling carrier check-calls, appointment scheduling, and status updates at scale.',
    whoItsFor: 'Brokerages and dispatch centers making hundreds of repetitive carrier check-calls daily.',
    howWeDeliver: [
      'Natural conversational voice agents integrated with your telephony and TMS',
      'Automated call logging, ETA extraction, and escalation to human dispatchers when needed',
    ],
    whyItMatters: 'Frees dispatchers to focus on complex loads and carrier relationships.',
    deliverables: ['Voice AI Agent', 'Telephony & TMS Integration', 'Call Transcripts & Logs'],
    timeline: '4–8 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'rpa-workflow-automation',
    title: '9. RPA & Workflow Automation',
    category: 'Build & Automate',
    description: 'End-to-end robotic process and API workflow automation removing repetitive manual portal tasks.',
    whoItsFor: 'Logistics teams stuck copying data between legacy carrier portals, spreadsheets, and internal systems.',
    howWeDeliver: [
      'Automate browser/portal workflows, EDI exception retries, and cross-system syncing',
      'Build resilient retry, alerting, and audit trails around every automated step',
    ],
    whyItMatters: 'Cuts operational overhead and eliminates human copy-paste errors.',
    deliverables: ['Automated Workflows', 'Portal Bots', 'Monitoring & Audit Logs'],
    timeline: '3–6 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'model-training-document-processing',
    title: '10. Model Training & Document Processing',
    category: 'Build & Automate',
    description: 'Custom AI/ML model training and intelligent document processing tuned to your freight formats.',
    whoItsFor: 'Enterprises with proprietary shipping documents, custom lane forecasting needs, or strict data privacy.',
    howWeDeliver: [
      'Fine-tune extraction and forecasting models on your historical logistics data',
      'Deploy on secure cloud infrastructure including IBM watsonx where appropriate',
    ],
    whyItMatters: 'Delivers higher accuracy on domain-specific freight documents than generic off-the-shelf tools.',
    deliverables: ['Custom Trained Models', 'Evaluation Benchmarks', 'Production API'],
    timeline: '6–10 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'agentic-ai-solutions',
    title: '11. Agentic AI Solutions',
    category: 'Build & Automate',
    description: 'Multi-step autonomous AI agents orchestrating complex logistics workflows across EDI, TMS, WMS, and email.',
    whoItsFor: 'Forward-thinking 3PLs and brokers building end-to-end autonomous dispatch, quoting, and back-office pipelines.',
    howWeDeliver: [
      'Design multi-agent architectures with tool access, guardrails, and human-in-the-loop approvals',
      'Integrate directly with your TMS, ERP, loadboards, and communication channels',
    ],
    whyItMatters: 'Transforms isolated automations into coordinated digital teammates.',
    deliverables: ['Multi-Agent Architecture', 'Guardrails & Approvals', 'Full System Integration'],
    timeline: '6–12 weeks',
    startingPrice: 'Project',
  },
  {
    slug: 'enterprise-solutions',
    title: 'Enterprise Solutions',
    category: 'Engineering & Integration',
    description: 'TMS modules, APIs, web apps, and document platforms built around your logistics business.',
    whoItsFor: '3PLs, freight forwarders, and carriers building custom operational platforms or customer portals.',
    howWeDeliver: [
      'Architect and build in Java & Spring Boot, Python, Ruby on Rails, React, and Terraform',
      'Deliver modular TMS features, shipper portals, and high-throughput APIs',
    ],
    whyItMatters: 'One domain-experienced team owns both the architecture and the production build.',
    deliverables: ['Custom TMS Modules', 'Web Portals & APIs', 'Cloud Infrastructure'],
    timeline: '2–6+ months',
    startingPrice: 'Project / Dedicated Team',
  },
  {
    slug: 'integration-edi',
    title: 'Integration & EDI',
    category: 'Engineering & Integration',
    description: 'EDI, TMS, and API connectivity across X12, AS2, SFTP, VANs, BizTalk Server, Cleo, IBM Sterling, and CData.',
    whoItsFor: 'Logistics companies onboarding trading partners, integrating ERP/WMS/TMS, or migrating off legacy EDI.',
    howWeDeliver: [
      'Full EDI lifecycle: assessment, partner onboarding, X12 mapping, 997/999 compliance, and API-to-EDI bridges',
      'Phased legacy migrations running old and new side by side without disrupting live operations',
    ],
    whyItMatters: 'Eliminates manual re-keying and keeps shipments and invoices flowing 24/7.',
    deliverables: ['Partner Onboarding & Maps', 'ERP/WMS/TMS Bridges', 'Managed EDI Support'],
    timeline: '2 weeks – Ongoing',
    startingPrice: 'Project / Managed',
  },
  {
    slug: 'mobile-development',
    title: 'Mobile Development',
    category: 'Engineering & Integration',
    description: 'Android, iOS, and cross-platform mobile apps for drivers, carriers, and warehouse teams.',
    whoItsFor: 'Carriers, 3PLs, and warehouse operators needing reliable mobile workflows in the field.',
    howWeDeliver: [
      'Build native iOS/Android or cross-platform React Native apps with offline support',
      'Integrate POD camera capture, GPS tracking, barcode scanning, and push alerts',
    ],
    whyItMatters: 'Connects drivers and warehouse staff directly to your TMS/WMS in real time.',
    deliverables: ['iOS & Android Apps', 'Driver & Warehouse Workflows', 'Store Deployment'],
    timeline: '2–4 months',
    startingPrice: 'Project',
  },
  {
    slug: 'technology-support',
    title: 'Technology & Support',
    category: 'Engineering & Integration',
    description: 'Production support, proactive EDI/system monitoring, and custom AI tooling for live logistics operations.',
    whoItsFor: 'Companies needing reliable 24/7 production support and continuous engineering improvements.',
    howWeDeliver: [
      'Proactive monitoring, incident triage, root cause analysis, and SLA-backed support',
      'Dedicated logistics-experienced engineers extending your internal capacity',
    ],
    whyItMatters: 'Keeps mission-critical freight and EDI systems running smoothly around the clock.',
    deliverables: ['24/7 Production Support', 'Monitoring & Alerts', 'Ongoing Enhancements'],
    timeline: 'Ongoing',
    startingPrice: 'Managed / Dedicated',
  },
];
