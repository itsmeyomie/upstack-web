export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServicePageContent {
  overview: string;
  approach: string;
  process: ServiceStep[];
  deliverables: string[];
  outcomes: string[];
}

const discovery: ServiceStep = {
  title: 'Discovery & Assessment',
  description:
    'We map your goals, current environment and constraints through stakeholder workshops and technical audits.',
};
const design: ServiceStep = {
  title: 'Solution Design',
  description:
    'Our architects design a tailored blueprint — scoped, secure and aligned to your budget and timeline.',
};
const build: ServiceStep = {
  title: 'Build & Configure',
  description:
    'Certified engineers implement, integrate and test every component to international quality standards.',
};
const deploy: ServiceStep = {
  title: 'Deploy & Train',
  description:
    'We go live with minimal disruption, train your team and hand over clear documentation.',
};
const support: ServiceStep = {
  title: 'Support & Optimize',
  description:
    'Ongoing monitoring, maintenance and improvements keep your solution performing at its best.',
};

export const SERVICE_PAGE_CONTENT: Record<string, ServicePageContent> = {
  'ai-solutions': {
    overview:
      'From intelligent automation to predictive analytics, we design AI solutions that turn data into decisive action — reducing manual work, surfacing insights and giving your teams a lasting competitive edge.',
    approach:
      'We start with business outcomes, not buzzwords. Every AI engagement is grounded in measurable ROI: we identify high-impact use cases, prepare your data responsibly and deploy models that integrate cleanly with your existing systems.',
    process: [
      discovery,
      { ...design, description: 'We define data pipelines, model architecture and integration points with your ERP, CRM or custom platforms.' },
      { ...build, description: 'Our data scientists and engineers train, validate and deploy models with rigorous testing and ethical guardrails.' },
      deploy,
      { ...support, description: 'We monitor model performance, retrain when needed and expand capabilities as your business evolves.' },
    ],
    deliverables: ['Use-case roadmap', 'Custom AI models & automations', 'Dashboards & reporting', 'Integration with existing systems', 'Documentation & training'],
    outcomes: ['Reduced manual processing', 'Faster, data-driven decisions', 'Scalable intelligent workflows', 'Measurable ROI within quarters'],
  },
  'cloud-solutions': {
    overview:
      'Move to the cloud with confidence. We architect, migrate and manage cloud environments that scale on demand, stay secure and keep costs under control — whether on AWS, Azure, Google Cloud or hybrid setups.',
    approach:
      'Cloud success is about strategy first. We assess your workloads, design the right architecture and execute phased migrations so your team experiences zero surprises and maximum uptime.',
    process: [
      discovery,
      { ...design, description: 'We select the optimal cloud model — public, private or hybrid — and design networking, security and cost controls.' },
      { ...build, description: 'Workloads are migrated in phases with rollback plans, encryption and compliance built in from day one.' },
      deploy,
      { ...support, description: 'We manage backups, patching, scaling and cost optimization so your cloud stays lean and reliable.' },
    ],
    deliverables: ['Cloud readiness assessment', 'Architecture & migration plan', 'Secure cloud deployment', 'Backup & disaster recovery', '24/7 monitoring options'],
    outcomes: ['Lower infrastructure costs', 'Improved uptime & resilience', 'Remote-ready collaboration', 'Elastic capacity on demand'],
  },
  'server-install-config-maintenance': {
    overview:
      'Your servers are the backbone of operations. We install, configure and maintain on-premise and hybrid server infrastructure that delivers peak performance, hardened security and near-zero unplanned downtime.',
    approach:
      'Reliability is engineered, not hoped for. We follow proven deployment checklists, harden every layer and implement proactive monitoring so issues are caught and resolved before they impact your business.',
    process: [
      { ...discovery, description: 'We audit your current infrastructure, capacity needs and growth projections to right-size every server.' },
      { ...design, description: 'Server topology, redundancy, storage and network design are mapped to your performance and budget requirements.' },
      { ...build, description: 'Hardware is installed, OS configured, security hardened and performance tuned by certified engineers.' },
      deploy,
      { ...support, description: 'Scheduled maintenance, patch management and 24/7 monitoring keep your servers healthy year-round.' },
    ],
    deliverables: ['Server hardware & OS setup', 'Security hardening', 'Performance tuning', 'Monitoring & alerting', 'Maintenance SLA options'],
    outcomes: ['Maximum uptime', 'Faster application performance', 'Reduced security risk', 'Predictable maintenance costs'],
  },
  'cctv-install-config-maintenance': {
    overview:
      'Protect what matters with professional CCTV systems — HD cameras, intelligent recording, remote access and seamless integration designed for offices, warehouses, retail and residential estates.',
    approach:
      'Effective surveillance starts with smart placement and reliable infrastructure. We survey your site, design camera coverage with no blind spots and configure systems you can monitor from anywhere, anytime.',
    process: [
      { ...discovery, description: 'Site survey and security assessment to identify coverage zones, lighting conditions and storage requirements.' },
      { ...design, description: 'Camera placement, NVR/DVR sizing, cabling routes and remote access architecture are fully planned.' },
      { ...build, description: 'Cameras, cabling and recording systems are installed, configured and tested for day and night performance.' },
      deploy,
      { ...support, description: 'Firmware updates, health checks and rapid repair keep your surveillance system always operational.' },
    ],
    deliverables: ['Site survey & design', 'HD camera installation', 'NVR/DVR configuration', 'Remote mobile viewing', 'Maintenance & support plans'],
    outcomes: ['24/7 visual security coverage', 'Deterrence & evidence capture', 'Remote monitoring from any device', 'Peace of mind, day and night'],
  },
  'biometric-solutions': {
    overview:
      'Replace keys and passwords with advanced biometric access control — fingerprint, facial recognition and multi-factor systems for secure entry, accurate time attendance and complete audit trails.',
    approach:
      'Security and convenience should coexist. We integrate biometric hardware with your HR, payroll and access systems so every entry is verified, logged and managed from a single platform.',
    process: [
      { ...discovery, description: 'We assess entry points, user volumes, existing HR systems and compliance requirements.' },
      { ...design, description: 'Device selection, access rules, integration architecture and failover plans are defined.' },
      { ...build, description: 'Biometric terminals are installed, enrolled and synced with your access and attendance systems.' },
      deploy,
      { ...support, description: 'User enrollment support, device maintenance and access rule updates as your organization grows.' },
    ],
    deliverables: ['Biometric hardware installation', 'Access control configuration', 'Time attendance integration', 'Admin dashboard & reporting', 'User enrollment support'],
    outcomes: ['Eliminated buddy-punching', 'Secure, keyless access', 'Accurate attendance records', 'Full audit compliance'],
  },
  'ip-phones-install-config-maintenance': {
    overview:
      'Modern VoIP and IP phone systems that deliver crystal-clear communication, seamless conferencing and scalable lines — professionally installed, configured and supported for businesses of every size.',
    approach:
      'Communication downtime costs revenue. We design VoIP architectures with redundancy, quality-of-service tuning and intuitive configurations so your team stays connected internally and with clients.',
    process: [
      { ...discovery, description: 'We review call volumes, existing numbers, network capacity and remote-work requirements.' },
      { ...design, description: 'PBX/VoIP platform, handset selection, call routing and QoS policies are architected.' },
      { ...build, description: 'IP phones, switches and PBX systems are installed, programmed and load-tested.' },
      deploy,
      { ...support, description: 'Ongoing maintenance, trunk management and user support keep calls flowing without interruption.' },
    ],
    deliverables: ['VoIP/PBX system setup', 'IP phone deployment', 'Call routing & IVR', 'HD voice quality tuning', 'Maintenance & support'],
    outcomes: ['Lower telecom costs', 'Crystal-clear HD voice', 'Scalable lines on demand', 'Unified business communications'],
  },
  'it-equipment-sourcing': {
    overview:
      'Genuine, high-quality IT hardware from trusted global brands — laptops, desktops, servers, networking gear and peripherals — sourced competitively and delivered ready to deploy.',
    approach:
      'Quality equipment is the foundation of reliable operations. We leverage global supplier networks to deliver authentic products at competitive prices, with warranty support and fast delivery across Kenya.',
    process: [
      { ...discovery, description: 'We understand your specifications, quantities, budget and deployment timeline.' },
      { ...design, description: 'We recommend optimal configurations from trusted brands that match your performance needs.' },
      { ...build, description: 'Equipment is procured, quality-checked and prepared for delivery or on-site installation.' },
      { ...deploy, description: 'Hardware is delivered, installed and configured to your requirements.' },
      { ...support, description: 'Warranty coordination, replacements and future procurement support as you scale.' },
    ],
    deliverables: ['Competitive quotations', 'Genuine branded hardware', 'Quality assurance checks', 'Delivery & installation', 'Warranty support'],
    outcomes: ['Trusted global brands', 'Competitive pricing', 'Fast, reliable delivery', 'Reduced procurement overhead'],
  },
  'gaming-it-support-24-7': {
    overview:
      'Round-the-clock IT support for gaming setups, esports venues, home offices and business networks — expert troubleshooting, optimization and consultancy whenever you need it, day or night.',
    approach:
      'When systems go down, response time is everything. Our 24/7 helpdesk combines remote diagnostics with on-site expertise to resolve issues fast — from laggy networks to full system rebuilds.',
    process: [
      { ...discovery, description: 'We assess your setup, pain points and support expectations to define SLA tiers.' },
      { ...design, description: 'Support workflows, escalation paths and monitoring tools are configured for your environment.' },
      { ...build, description: 'Systems are optimized, secured and baseline-tested for peak performance.' },
      { ...deploy, description: 'Your team receives access channels — phone, email, remote — for instant support.' },
      { ...support, description: '24/7 monitoring, proactive maintenance and rapid incident response keep you running.' },
    ],
    deliverables: ['24/7 helpdesk access', 'Remote & on-site support', 'Network optimization', 'Gaming rig tuning', 'Proactive monitoring'],
    outcomes: ['Minimal downtime', 'Optimized performance', 'Expert guidance on demand', 'Peace of mind around the clock'],
  },
  'website-design-development': {
    overview:
      'Stunning, responsive websites and landing pages that captivate visitors and convert them into customers — built with modern design principles, blazing performance and SEO best practices.',
    approach:
      'Your website is your digital storefront. We combine award-caliber design with clean code, mobile-first layouts and conversion-focused UX so every visit moves your business forward.',
    process: [
      { ...discovery, description: 'Brand workshops, competitor analysis and audience research shape the creative direction.' },
      { ...design, description: 'Wireframes and high-fidelity mockups are crafted, reviewed and refined with your team.' },
      { ...build, description: 'Responsive front-end development, CMS integration and performance optimization bring designs to life.' },
      { ...deploy, description: 'Launch on secure hosting with SSL, analytics and search-engine optimization configured.' },
      { ...support, description: 'Content updates, security patches and performance monitoring keep your site fresh.' },
    ],
    deliverables: ['Custom responsive design', 'Mobile-first development', 'SEO & analytics setup', 'CMS integration', 'Launch & training'],
    outcomes: ['Professional online presence', 'Higher visitor engagement', 'Improved search visibility', 'More leads & conversions'],
  },
  'custom-software-systems-development': {
    overview:
      'Bespoke software and business systems engineered around your exact workflows — eliminating spreadsheet chaos, automating processes and scaling securely as your organization grows.',
    approach:
      'Off-the-shelf rarely fits perfectly. We embed with your team to understand how work actually flows, then build tailored systems that automate the repetitive and empower the strategic.',
    process: [
      { ...discovery, description: 'Deep-dive into workflows, pain points, integrations and success metrics with key stakeholders.' },
      { ...design, description: 'System architecture, database design, UI/UX prototypes and integration maps are created.' },
      { ...build, description: 'Agile sprints deliver working features iteratively with continuous testing and feedback loops.' },
      { ...deploy, description: 'Phased rollout, data migration, user training and go-live support ensure smooth adoption.' },
      { ...support, description: 'Bug fixes, feature enhancements and scaling support as your business evolves.' },
    ],
    deliverables: ['Requirements & architecture docs', 'Custom application development', 'Third-party integrations', 'User training & documentation', 'Ongoing maintenance'],
    outcomes: ['Streamlined operations', 'Eliminated manual bottlenecks', 'Real-time business visibility', 'Software that scales with you'],
  },
  'android-mobile-app-development': {
    overview:
      'Native and cross-platform mobile apps that put your business in every pocket — intuitive UI/UX, robust backends and seamless performance on Android, iOS and beyond.',
    approach:
      'Mobile users expect speed and simplicity. We design apps with delightful interfaces, offline-capable architectures and secure APIs so your customers and teams stay engaged wherever they are.',
    process: [
      { ...discovery, description: 'User research, feature prioritization and platform strategy define the product roadmap.' },
      { ...design, description: 'Interactive prototypes and polished UI designs are validated before a single line of code is written.' },
      { ...build, description: 'Native or cross-platform development with rigorous QA across devices and OS versions.' },
      { ...deploy, description: 'App store submission, launch marketing support and analytics integration.' },
      { ...support, description: 'Version updates, bug fixes and feature releases keep your app competitive.' },
    ],
    deliverables: ['UX research & prototyping', 'Native/cross-platform app', 'Backend API development', 'App store deployment', 'Post-launch support'],
    outcomes: ['Exceptional user experiences', 'Broader customer reach', 'Increased engagement & retention', 'Mobile-first business capability'],
  },
  'web-app-development': {
    overview:
      'Powerful cloud-based web applications, dashboards and portals — engineered for performance, security and growth across any browser, from internal tools to customer-facing platforms.',
    approach:
      'Web apps should feel instant and work everywhere. We build scalable cloud architectures with modern frameworks, role-based access and real-time capabilities that grow with your user base.',
    process: [
      { ...discovery, description: 'Functional requirements, user roles, integrations and scalability targets are documented.' },
      { ...design, description: 'Information architecture, UI design and API contracts are finalized collaboratively.' },
      { ...build, description: 'Full-stack development with automated testing, CI/CD pipelines and security reviews.' },
      { ...deploy, description: 'Cloud deployment with load balancing, SSL, monitoring and backup strategies.' },
      { ...support, description: 'Performance tuning, security updates and feature iterations on an ongoing basis.' },
    ],
    deliverables: ['Cloud web application', 'Admin dashboards & portals', 'API development', 'Cloud deployment & DevOps', 'Security & performance audits'],
    outcomes: ['Accessible from any browser', 'Real-time data & collaboration', 'Enterprise-grade security', 'Scalable cloud infrastructure'],
  },
  'erp-solutions-implementation': {
    overview:
      'End-to-end ERP deployment for Tally, SAP, Fumas and leading platforms — unifying finance, inventory, HR and operations into one powerful system your entire organization can rely on.',
    approach:
      'ERP success is 20% software and 80% implementation. We configure modules to match your processes, migrate data cleanly and train teams thoroughly so adoption sticks from day one.',
    process: [
      { ...discovery, description: 'Business process mapping, module selection and data audit across all departments.' },
      { ...design, description: 'ERP configuration plan, chart of accounts, workflows and integration architecture.' },
      { ...build, description: 'System setup, customization, data migration and parallel testing with your team.' },
      { ...deploy, description: 'Go-live support, user training and hypercare period for smooth transition.' },
      { ...support, description: 'Ongoing support, upgrades, report customization and process optimization.' },
    ],
    deliverables: ['ERP platform setup', 'Module configuration', 'Data migration', 'Staff training programs', 'Ongoing ERP support'],
    outcomes: ['Unified business operations', 'Real-time financial visibility', 'Reduced manual reporting', 'Compliance-ready records'],
  },
  'agritech-solutions': {
    overview:
      'Technology-driven agriculture for the modern farmer — farm management systems, IoT sensors, precision farming tools and market-linkage platforms that boost yields, cut waste and connect you to markets.',
    approach:
      'Smart farming starts with actionable data. We deploy sensors, platforms and analytics that give farmers and agribusinesses real-time visibility into crops, livestock, supply chains and market opportunities.',
    process: [
      { ...discovery, description: 'Farm assessment, crop/livestock profiling and technology readiness evaluation.' },
      { ...design, description: 'IoT sensor layout, platform architecture and data dashboard design tailored to your operation.' },
      { ...build, description: 'Hardware deployment, software configuration and integration with existing farm processes.' },
      { ...deploy, description: 'Field training for farmers and managers, plus go-live support during first harvest cycle.' },
      { ...support, description: 'Sensor maintenance, platform updates and seasonal optimization consulting.' },
    ],
    deliverables: ['Farm management platform', 'IoT sensor deployment', 'Precision farming tools', 'Supply-chain & market linkage', 'Data analytics dashboards'],
    outcomes: ['Higher crop yields', 'Reduced resource waste', 'Data-driven farm decisions', 'Better market access & pricing'],
  },
  'data-analysis': {
    overview:
      'Turn scattered spreadsheets and system exports into a single source of truth. We help Kenyan businesses clean, model and analyze data so leaders can spot trends, measure performance and act on insights — not guesswork.',
    approach:
      'Analytics only works when it answers real questions. We start with your KPIs and decision points, then build pipelines and visualizations that deliver trustworthy numbers your team can use every day.',
    process: [
      { ...discovery, description: 'We identify key metrics, data sources, reporting gaps and stakeholders who need actionable insight.' },
      { ...design, description: 'Data models, dashboard layouts and analysis workflows are scoped to your ERP, CRM and operational systems.' },
      { ...build, description: 'We cleanse data, build analytical models and configure dashboards with validation checks at every stage.' },
      { ...deploy, description: 'Dashboards go live with user training and documented definitions so everyone reads the same numbers.' },
      { ...support, description: 'We refine metrics, add new data sources and expand analysis as your business questions evolve.' },
    ],
    deliverables: ['Data audit & KPI framework', 'Cleaned datasets & models', 'Interactive dashboards', 'Automated data pipelines', 'Documentation & training'],
    outcomes: ['Faster, evidence-based decisions', 'Clear visibility into performance', 'Reduced manual spreadsheet work', 'Scalable analytics foundation'],
  },
  'erp-migration': {
    overview:
      'Move off aging or fragmented systems onto a modern ERP without losing history or halting operations. We plan, migrate and validate every record — finance, inventory, HR and more — so your new platform starts clean and complete.',
    approach:
      'Migration risk comes from poor planning. We map legacy data to target modules, run parallel testing and execute phased cutovers with rollback plans so your team transitions confidently.',
    process: [
      { ...discovery, description: 'Legacy system audit, data quality review and target ERP module mapping across all departments.' },
      { ...design, description: 'Migration strategy, field mapping, cutover timeline and integration architecture are finalized.' },
      { ...build, description: 'Data is extracted, transformed, loaded and reconciled with rigorous validation and test cycles.' },
      { ...deploy, description: 'Phased go-live with hypercare support, user training and legacy system decommission planning.' },
      { ...support, description: 'Post-migration tuning, report fixes and ongoing optimization as teams adopt the new platform.' },
    ],
    deliverables: ['Migration strategy & mapping', 'Data extraction & cleansing', 'Parallel testing & validation', 'Cutover & go-live support', 'Post-migration documentation'],
    outcomes: ['Minimal operational disruption', 'Accurate historical data preserved', 'Unified ERP from day one', 'Faster adoption by staff'],
  },
  'data-reporting': {
    overview:
      'Stop chasing numbers in email attachments. We design automated reports and live dashboards — financial statements, operational KPIs and executive summaries — delivered on schedule to the right people in the right format.',
    approach:
      'Good reporting is consistent and effortless. We connect to your source systems, standardize calculations and automate delivery so stakeholders always see current, trusted figures.',
    process: [
      { ...discovery, description: 'We catalog existing reports, audiences, delivery schedules and pain points in current reporting.' },
      { ...design, description: 'Report templates, data connections, calculation logic and dashboard layouts are defined and approved.' },
      { ...build, description: 'Reports and dashboards are built, tested against source systems and configured for automated distribution.' },
      { ...deploy, description: 'Scheduled delivery goes live with training on reading, filtering and exporting report outputs.' },
      { ...support, description: 'We add new reports, adjust metrics and maintain connections as your systems and needs change.' },
    ],
    deliverables: ['Custom report templates', 'Automated scheduled delivery', 'Executive & operational dashboards', 'Source system integrations', 'User guides & training'],
    outcomes: ['Timely, accurate reporting', 'Less manual report preparation', 'Consistent metrics across teams', 'Better visibility for leadership'],
  },
  training: {
    overview:
      'Technology delivers ROI only when people know how to use it. We provide practical, hands-on training for ERP platforms, business software, IT systems and security awareness — tailored to roles from front-line staff to managers.',
    approach:
      'Training sticks when it mirrors real work. We use your live systems, real scenarios and role-based curricula so teams leave sessions confident and productive on day one.',
    process: [
      { ...discovery, description: 'Skills assessment, role mapping and training objectives aligned to your systems and workflows.' },
      { ...design, description: 'Curriculum, materials, session formats and assessment methods are tailored to each user group.' },
      { ...build, description: 'Training guides, exercises and sandbox environments are prepared for hands-on learning.' },
      { ...deploy, description: 'Sessions delivered on-site or remotely with Q&A, practice tasks and completion tracking.' },
      { ...support, description: 'Refresher sessions, new-hire onboarding packs and updated materials as systems evolve.' },
    ],
    deliverables: ['Role-based training curriculum', 'Hands-on session delivery', 'Training manuals & quick guides', 'Assessment & completion tracking', 'Refresher & onboarding support'],
    outcomes: ['Faster system adoption', 'Reduced support ticket volume', 'More confident, productive staff', 'Sustained knowledge retention'],
  },
};
