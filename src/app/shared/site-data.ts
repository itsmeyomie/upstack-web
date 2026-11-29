import { SERVICE_PAGE_CONTENT, ServiceStep } from './service-content';

export type { ServiceStep } from './service-content';

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  icon: string;
  highlights: string[];
  overview: string;
  approach: string;
  process: ServiceStep[];
  deliverables: string[];
  outcomes: string[];
}

export interface ValuePillar {
  title: string;
  caption: string;
  icon: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export const COMPANY = {
  name: 'Upstack Kenya Limited',
  short: 'Upstack',
  tagline: 'Innovative Technology Solutions for Modern Businesses',
  headline: 'We Empower Businesses Through Technology',
  subhead: 'Smart Solutions. Stronger Operations. Sustainable Growth.',
  phone: '0700 133 757',
  phoneHref: 'tel:+254700133757',
  whatsapp: '254700133757',
  whatsappDisplay: '0700 133 757',
  whatsappHref: 'https://wa.me/254700133757',
  email: 'info@upstack.co.ke',
  website: 'www.upstack.co.ke',
  location: 'Nairobi, Kenya',
  about:
    'Upstack Kenya Limited is a leading technology company dedicated to delivering innovative, reliable and scalable IT solutions. We help businesses embrace digital transformation through smart technology, quality equipment and exceptional support.',
  vision:
    'To be the top company that offers the best IT solutions, AI solutions, automating processes and quality equipment.',
  mission:
    'To deliver innovative, reliable and high-quality IT and AI solutions that help businesses automate processes, increase efficiency and achieve sustainable growth.',
};

export const PILLARS: ValuePillar[] = [
  { title: 'People', caption: 'Empowered', icon: 'people' },
  { title: 'Processes', caption: 'Automated', icon: 'processes' },
  { title: 'Performance', caption: 'Accelerated', icon: 'performance' },
];

function enrichService(
  slug: string,
  base: Omit<Service, 'slug' | 'overview' | 'approach' | 'process' | 'deliverables' | 'outcomes'>,
): Service {
  const page = SERVICE_PAGE_CONTENT[slug];
  return { slug, ...base, ...page };
}

export const SERVICES: Service[] = [
  enrichService('ai-solutions', {
    title: 'AI Solutions',
    short: 'Smart automation & insight',
    description:
      'Intelligent solutions that leverage AI to automate tasks, gain insights and drive smarter decision-making across your organization.',
    image: '/images/photos/ai-solutions.jpg',
    icon: 'ai',
    highlights: ['Process automation', 'Predictive insights', 'Custom AI models'],
  }),
  enrichService('cloud-solutions', {
    title: 'Cloud Solutions',
    short: 'Scalable & secure cloud',
    description:
      'Secure, scalable and flexible cloud solutions to help your business work smarter, collaborate seamlessly and grow faster.',
    image: '/images/photos/cloud-solutions.jpg',
    icon: 'cloud',
    highlights: ['Migration & hosting', 'Backup & recovery', 'Cost optimization'],
  }),
  enrichService('server-install-config-maintenance', {
    title: 'Server Install, Config & Maintenance',
    short: 'Reliable infrastructure',
    description:
      'Reliable server setup, configuration and maintenance to ensure maximum performance, security and uptime for your operations.',
    image: '/images/photos/server-solutions.jpg',
    icon: 'server',
    highlights: ['On-prem & hybrid', 'Performance tuning', 'Proactive monitoring'],
  }),
  enrichService('cctv-install-config-maintenance', {
    title: 'CCTV Install, Config & Maintenance',
    short: 'Smart surveillance',
    description:
      'End-to-end CCTV solutions for enhanced security, real-time monitoring and complete peace of mind, day and night.',
    image: '/images/photos/cctv-solutions.jpg',
    icon: 'cctv',
    highlights: ['HD surveillance', 'Remote viewing', 'Cloud & local storage'],
  }),
  enrichService('biometric-solutions', {
    title: 'Biometric Solutions',
    short: 'Secure access control',
    description:
      'Advanced biometric systems for access control, time attendance and enhanced security management across your premises.',
    image: '/images/photos/biometric-solutions.jpg',
    icon: 'biometric',
    highlights: ['Fingerprint & facial', 'Time attendance', 'Access control'],
  }),
  enrichService('ip-phones-install-config-maintenance', {
    title: 'IP Phones Install, Config & Maintenance',
    short: 'Seamless communication',
    description:
      'Professional installation, configuration and ongoing maintenance of IP phone systems for seamless, crystal-clear communication.',
    image: '/images/photos/ipphones-solutions.jpg',
    icon: 'phone',
    highlights: ['VoIP systems', 'HD voice', 'Scalable lines'],
  }),
  enrichService('it-equipment-sourcing', {
    title: 'IT Equipment Sourcing',
    short: 'Genuine quality gear',
    description:
      'We supply genuine, high-quality IT equipment from trusted global brands at competitive prices, delivered to your door.',
    image: '/images/photos/equipment-solutions.jpg',
    icon: 'equipment',
    highlights: ['Trusted brands', 'Competitive pricing', 'Global sourcing'],
  }),
  enrichService('gaming-it-support-24-7', {
    title: 'Gaming & IT Support 24/7',
    short: 'Always-on support',
    description:
      '24/7 support and consultancy for gaming systems, networks and all your IT needs — we are always here when you need us.',
    image: '/images/photos/gaming-solutions.jpg',
    icon: 'gaming',
    highlights: ['24/7 helpdesk', 'Network solutions', 'Remote assistance'],
  }),
  enrichService('website-design-development', {
    title: 'Website Design & Development',
    short: 'Modern web presence',
    description:
      'Modern, responsive business websites and landing pages that look stunning on every device and turn visitors into customers.',
    image: '/images/photos/web-design.jpg',
    icon: 'web',
    highlights: ['Responsive design', 'SEO friendly', 'Fast & secure'],
  }),
  enrichService('custom-software-systems-development', {
    title: 'Custom Software / Systems Development',
    short: 'Bespoke systems',
    description:
      'Bespoke business systems and automation tailored to your exact workflows — built to streamline operations and scale with you.',
    image: '/images/photos/custom-software.jpg',
    icon: 'code',
    highlights: ['Tailored solutions', 'Workflow automation', 'Scalable & secure'],
  }),
  enrichService('android-mobile-app-development', {
    title: 'Android & Mobile App Development',
    short: 'Native & cross-platform',
    description:
      'Native and cross-platform mobile apps that deliver exceptional user experiences and put your business in every pocket.',
    image: '/images/photos/mobile-app.jpg',
    icon: 'mobile',
    highlights: ['Android & iOS', 'Cross-platform', 'Modern UI/UX'],
  }),
  enrichService('web-app-development', {
    title: 'Web App Development',
    short: 'Cloud-based platforms',
    description:
      'Scalable, cloud-based web applications and portals engineered for performance, security and growth across any browser.',
    image: '/images/photos/web-app.jpg',
    icon: 'webapp',
    highlights: ['Cloud-powered', 'Dashboards & portals', 'High performance'],
  }),
  enrichService('erp-solutions-implementation', {
    title: 'ERP Solutions & Implementation',
    short: 'Enterprise platforms',
    description:
      'Deployment, configuration and support for leading ERP platforms including Tally, SAP and Fumas to unify and run your business.',
    image: '/images/photos/erp-solutions.jpg',
    icon: 'erp',
    highlights: ['Tally, SAP & Fumas', 'Setup & integration', 'Training & support'],
  }),
  enrichService('agritech-solutions', {
    title: 'AgriTech Solutions',
    short: 'Smart agriculture',
    description:
      'Smart, technology-driven solutions for modern agriculture — farm management systems, IoT sensors and precision farming, supply-chain and market-linkage platforms, plus data-driven insights to boost yields and efficiency.',
    image: '/images/photos/agritech.jpg',
    icon: 'agritech',
    highlights: ['Farm Management Systems', 'IoT & Precision Farming', 'Data-Driven Insights'],
  }),
  enrichService('data-analysis', {
    title: 'Data Analysis',
    short: 'Actionable insights',
    description:
      'Transform raw business data into clear, actionable insights — advanced analytics, trend identification and decision-ready dashboards that help you understand performance and plan with confidence.',
    image: '/images/photos/data-analysis.jpg',
    icon: 'chart',
    highlights: ['Business analytics', 'Trend & pattern detection', 'Interactive dashboards'],
  }),
  enrichService('erp-migration', {
    title: 'ERP Migration',
    short: 'Seamless platform moves',
    description:
      'Safe, structured migration from legacy systems to modern ERP platforms — data cleansing, module mapping and phased cutover with minimal disruption to your daily operations.',
    image: '/images/photos/erp-migration.jpg',
    icon: 'migration',
    highlights: ['Legacy to modern ERP', 'Data migration & validation', 'Phased go-live support'],
  }),
  enrichService('data-reporting', {
    title: 'Data Reporting',
    short: 'Clear business reports',
    description:
      'Automated, accurate reporting that keeps stakeholders informed — custom reports, scheduled delivery and real-time dashboards tailored to finance, operations and executive teams.',
    image: '/images/photos/data-reporting.jpg',
    icon: 'report',
    highlights: ['Custom report design', 'Automated scheduling', 'Real-time dashboards'],
  }),
  enrichService('training', {
    title: 'Training',
    short: 'Empowered teams',
    description:
      'Hands-on IT and systems training for your staff — from ERP and software platforms to cybersecurity basics, delivered on-site or remotely by experienced Kenyan trainers.',
    image: '/images/photos/training.jpg',
    icon: 'training',
    highlights: ['ERP & software training', 'On-site or remote', 'Certified trainers'],
  }),
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(current: Service, limit = 3): Service[] {
  return SERVICES.filter((s) => s.slug !== current.slug).slice(0, limit);
}

export interface ContactMessage {
  name: string;
  email?: string;
  phone?: string;
  service?: string;
  message: string;
}

export function buildWhatsAppMessage(payload: ContactMessage): string {
  const lines = [
    `Hello Upstack, my name is ${payload.name.trim()}.`,
    payload.service ? `I'm interested in: ${payload.service}` : '',
    payload.message.trim(),
    payload.email ? `Email: ${payload.email.trim()}` : '',
    payload.phone ? `Phone: ${payload.phone.trim()}` : '',
  ].filter(Boolean);

  return lines.join('\n');
}

export function getWhatsAppUrl(message?: string): string {
  if (!message?.trim()) {
    return COMPANY.whatsappHref;
  }
  return `${COMPANY.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export function getServiceWhatsAppUrl(serviceTitle: string): string {
  return getWhatsAppUrl(
    `Hello Upstack, I'm interested in ${serviceTitle} and would like a quote.`,
  );
}

export const FEATURES: Feature[] = [
  {
    title: 'Expertise You Can Trust',
    description: 'Experienced professionals delivering proven, results-driven solutions.',
    icon: 'badge',
  },
  {
    title: '24/7 Reliable Support',
    description: 'We are always here when you need us, around the clock, every day.',
    icon: 'support',
  },
  {
    title: 'Quality & Reliability',
    description: 'We use best practices and quality equipment to ensure dependable results.',
    icon: 'shield',
  },
  {
    title: 'Innovative Solutions',
    description: 'We leverage the latest technologies like AI, Cloud and Automation to keep you ahead.',
    icon: 'bulb',
  },
  {
    title: 'Client-Centered Approach',
    description: 'Your success is our priority. We listen, understand and deliver tailored solutions.',
    icon: 'heart',
  },
  {
    title: 'Global Standards',
    description: 'International best practices applied locally to power businesses of every size.',
    icon: 'globe',
  },
];

export const CLIENTS = [
  'Dessra Ventures',
  'Mighty Industries',
  'Rombus Concrete Limited',
];

export const STATS = [
  { value: '24/7', label: 'Support & Monitoring' },
  { value: '18+', label: 'Core Service Lines' },
  { value: '100%', label: 'Client Commitment' },
  { value: '∞', label: 'Scalable Growth' },
];
