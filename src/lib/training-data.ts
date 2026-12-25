export interface TrainingCourse {
  slug: string;
  name: string;
  shortDesc: string; // Concise 1-line menu description
  shortContent: string; // Short informative overview
  category: string;
  duration: string;
  mode: string;
  topics: string[];
  audience: string[];
  seoTitle: string; // <= 70 chars
  seoDescription: string; // 70-165 chars
}

export const TRAINING_CONTACT = {
  email: 'rkmvedant@gmail.com',
  mobile: '8421801742',
  mobileDisplay: '+91 8421801742',
  telHref: 'tel:+918421801742',
  whatsappHref: 'https://wa.me/918421801742',
};

export const TRAINING_COURSES: TrainingCourse[] = [
  {
    slug: 'cybersecurity-training',
    name: 'Cybersecurity Training',
    shortDesc: 'Core cyber defense, threat awareness & protection skills',
    shortContent:
      'Practical Cybersecurity Training designed to help individuals and organizations protect endpoints, cloud accounts, banking workflows, and sensitive business data against phishing, ransomware, account takeover, and server intrusions.',
    category: 'Cybersecurity',
    duration: '4–6 Weeks',
    mode: 'Live Online / Corporate Cohorts',
    topics: [
      'Network, endpoint, and cloud security fundamentals',
      'Phishing, social engineering, ransomware & account-takeover defense',
      'Vulnerability assessment, patching hygiene & incident response basics',
      'Practical security controls for personal and enterprise protection',
    ],
    audience: [
      'Working professionals, students & career switchers',
      'Corporate employees, IT administrators & business owners',
    ],
    seoTitle: 'Cybersecurity Training — Protect Yourself & Org | RKMIDIGILABS',
    seoDescription:
      'Hands-on Cybersecurity Training covering phishing defense, network security, cloud protection, and incident response. Contact rkmvedant@gmail.com.',
  },
  {
    slug: 'soc-training',
    name: 'SOC Training',
    shortDesc: 'SIEM monitoring, alert triage & incident response',
    shortContent:
      'Hands-on Security Operations Center (SOC) Training covering real-time log monitoring, SIEM alert triage, threat detection, and structured incident escalation so analysts can detect and stop breaches before damage spreads.',
    category: 'SecOps & Defense',
    duration: '4–6 Weeks',
    mode: 'Live Labs & Guided Projects',
    topics: [
      'SOC L1/L2 roles, workflows & MITRE ATT&CK mapping',
      'SIEM monitoring, log correlation & false-positive triage',
      'Endpoint & network threat hunting fundamentals',
      'Incident escalation, containment playbooks & shift reporting',
    ],
    audience: [
      'Aspiring SOC analysts & blue-team defenders',
      'IT support & network engineers transitioning into security operations',
    ],
    seoTitle: 'SOC Training — SIEM & Incident Response | RKMIDIGILABS',
    seoDescription:
      'Practical SOC Training for L1/L2 analysts covering SIEM triage, MITRE ATT&CK, threat detection & incident response. Contact 8421801742 for details.',
  },
  {
    slug: 'servicenow-grc',
    name: 'ServiceNow GRC',
    shortDesc: 'Policy, compliance, risk & audit automation on IRM',
    shortContent:
      'Job-oriented ServiceNow GRC / IRM Training covering entity scoping, policy and compliance lifecycle, continuous control monitoring, risk assessments, issue remediation, and automated audit workflows.',
    category: 'GRC Platforms',
    duration: '4–5 Weeks',
    mode: 'Live Platform Walkthroughs',
    topics: [
      'Entity types, entity scoping & UCF / citations hierarchy',
      'Policy & Compliance lifecycle, controls & attestation workflows',
      'Risk Management: appetite, thresholds & advanced risk assessments',
      'Indicator templates, issue triage & remediation task automation',
    ],
    audience: [
      'GRC consultants, IT auditors & ServiceNow professionals',
      'Compliance managers automating enterprise risk registers',
    ],
    seoTitle: 'ServiceNow GRC (IRM) Training & Workflows | RKMIDIGILABS',
    seoDescription:
      'Practical ServiceNow GRC & IRM Training covering policy, compliance, risk registers, indicators & audit workflows. Email rkmvedant@gmail.com.',
  },
  {
    slug: 'rmf',
    name: 'RMF',
    shortDesc: 'NIST SP 800-37 7-step Risk Management Framework',
    shortContent:
      'Structured Risk Management Framework (RMF) Training aligned with NIST SP 800-37 Rev. 2 and SP 800-53 controls — guiding teams step by step from Prepare and Categorize through Assess, Authorize, and Continuous Monitor.',
    category: 'Risk Management',
    duration: '3–4 Weeks',
    mode: 'Live Online / Workshop',
    topics: [
      '7 RMF steps: Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor',
      'Security control selection & baselines (NIST SP 800-53 / 800-53B)',
      'Assessment procedures & evidence planning (SP 800-53A)',
      'Building SSP, SAP, SAR, and POA&M authorization documentation',
    ],
    audience: [
      'ISSOs, risk analysts & federal/enterprise compliance teams',
      'GRC practitioners preparing structured authorization packages',
    ],
    seoTitle: 'RMF Training — NIST SP 800-37 & 800-53 | RKMIDIGILABS',
    seoDescription:
      'Structured RMF Training covering Prepare through Monitor under NIST SP 800-37 Rev. 2, 800-53 controls & POA&M workflows. Contact 8421801742.',
  },
  {
    slug: 'aigp',
    name: 'AIGP',
    shortDesc: 'AI Governance lifecycle, EU AI Act & ISO 42001',
    shortContent:
      'Focused AI Governance Professional (AIGP) Training aligned with the IAPP AIGP Body of Knowledge — covering AI risk management, global regulations (EU AI Act, GDPR, NIST AI RMF, ISO 42001), bias testing, and responsible deployment.',
    category: 'AI Governance',
    duration: '4–6 Weeks',
    mode: 'Live Executive & Exam-Prep Cohort',
    topics: [
      'AI governance foundations, roles, harms & trust principles',
      'Global AI laws: EU AI Act risk tiers, GDPR & privacy obligations',
      'AI risk & impact assessments, bias auditing & human oversight',
      'Model monitoring, incident CAPA & ISO/IEC 42001 alignment',
    ],
    audience: [
      'Privacy officers, GRC leads, AI product managers & legal counsel',
      'Professionals preparing independently for the IAPP AIGP exam',
    ],
    seoTitle: 'AIGP Training — AI Governance & ISO 42001 | RKMIDIGILABS',
    seoDescription:
      'Independent AIGP Training aligned with IAPP AIGP domains, EU AI Act, NIST AI RMF & ISO 42001. Contact rkmvedant@gmail.com or 8421801742.',
  },
  {
    slug: 'cissp',
    name: 'CISSP',
    shortDesc: '8-domain enterprise security architecture & management',
    shortContent:
      'Comprehensive CISSP Training covering all 8 ISC2 security domains — helping experienced security engineers, architects, and managers think like risk-focused leaders across architecture, IAM, operations, and governance.',
    category: 'Leadership Certifications',
    duration: '6–8 Weeks',
    mode: 'Live Weekend / Corporate Cohort',
    topics: [
      'Security & Risk Management, Asset Security & Governance',
      'Security Architecture, Engineering & Communications/Network Security',
      'Identity & Access Management (IAM) and Security Assessment/Testing',
      'Security Operations & Software Development Security concepts',
    ],
    audience: [
      'Security architects, senior engineers & IT managers',
      'Practitioners preparing independently for the CISSP certification',
    ],
    seoTitle: 'CISSP Training — 8 Security Domains Prep | RKMIDIGILABS',
    seoDescription:
      'Structured CISSP Training covering all 8 ISC2 domains from risk management to security operations. Contact rkmvedant@gmail.com or 8421801742.',
  },
  {
    slug: 'cism',
    name: 'CISM',
    shortDesc: 'Security governance, risk & incident leadership',
    shortContent:
      'Executive CISM Training focused on the 4 ISACA information security management domains — bridging business objectives, security governance, risk management, program development, and enterprise incident leadership.',
    category: 'Leadership Certifications',
    duration: '4–6 Weeks',
    mode: 'Live Online / Mentoring',
    topics: [
      'Domain 1: Information Security Governance & strategy alignment',
      'Domain 2: Information Risk Management & business impact analysis',
      'Domain 3: Information Security Program development & metrics',
      'Domain 4: Incident Management planning, response & recovery',
    ],
    audience: [
      'Aspiring CISOs, IT security managers & audit leaders',
      'Professionals preparing independently for the ISACA CISM exam',
    ],
    seoTitle: 'CISM Training — Security Management Prep | RKMIDIGILABS',
    seoDescription:
      'Executive CISM Training covering governance, risk, security program & incident management domains. Contact rkmvedant@gmail.com or 8421801742.',
  },
  {
    slug: 'sap-pp-training',
    name: 'SAP PP Training',
    shortDesc: 'Production planning, MRP, BOM & shop-floor execution',
    shortContent:
      'Practical SAP Production Planning (SAP PP) Training covering master data, Bill of Materials (BOM), work centers, routings, demand management, MRP runs, and production order execution for manufacturing and ERP teams.',
    category: 'ERP & Enterprise Systems',
    duration: '4–6 Weeks',
    mode: 'Live Online / Practical Sessions',
    topics: [
      'PP master data: material master, BOM, work centers & routings',
      'Demand management, forecasting & Material Requirements Planning (MRP)',
      'Production order creation, confirmation & goods movement cycle',
      'Integration basics with MM, SD, QM & CO modules',
    ],
    audience: [
      'Manufacturing engineers, ERP consultants & operations planners',
      'Graduates and IT professionals building SAP functional skills',
    ],
    seoTitle: 'SAP PP Training — Production Planning & MRP | RKMIDIGILABS',
    seoDescription:
      'Practical SAP PP Training covering BOM, routing, MRP, production orders & ERP integration. Contact rkmvedant@gmail.com or 8421801742.',
  },
  {
    slug: 'odoo-erp-training',
    name: 'Odoo ERP Training',
    shortDesc: 'Functional modules, inventory, CRM & accounting setup',
    shortContent:
      'Hands-on Odoo ERP Training enabling teams and consultants to configure Sales, CRM, Purchase, Inventory, Manufacturing, and Accounting workflows for streamlined business operations.',
    category: 'ERP & Enterprise Systems',
    duration: '4 Weeks',
    mode: 'Live Online / Functional Labs',
    topics: [
      'Odoo navigation, company setup, user roles & access rights',
      'CRM, Sales, Purchase & Inventory end-to-end flows',
      'Manufacturing basics, invoicing & core accounting setup',
      'Reporting, dashboards & implementation best practices',
    ],
    audience: [
      'SME business owners, ERP functional consultants & ops teams',
      'Students and IT professionals learning open-source ERP deployment',
    ],
    seoTitle: 'Odoo ERP Training — Functional Modules & Setup | RKMIDIGILABS',
    seoDescription:
      'Hands-on Odoo ERP Training covering CRM, Sales, Inventory, Purchase & Accounting workflows. Contact rkmvedant@gmail.com or 8421801742.',
  },
];
