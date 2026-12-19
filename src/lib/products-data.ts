export type ProductPreviewKind = 'whiteboard' | 'rmf' | 'aigp' | 'soc' | 'rpa';

export interface ProductFeature {
  title: string;
  description: string;
  metricBadge: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  badge: string;
  headline: string;
  seoTitle: string; // Strictly <= 70 chars
  seoDescription: string; // Strictly 70-165 chars
  summary: string;
  description: string;
  previewKind: ProductPreviewKind;
  deploymentModel: string;
  startingPriceLabel: string;
  targetAudience: string[];
  standardsAndTech: string[];
  features: ProductFeature[];
  useCases: string[];
  faqs: ProductFaq[];
  keywords: string[];
  relatedLinks: { label: string; href: string }[];
  liveTryHref?: string;
  liveTryLabel?: string;
  linkedinPostDraft: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'prod-teaching-whiteboard',
    slug: 'teaching-whiteboard',
    name: 'RKMIDIGILABS Teaching Whiteboard',
    shortName: 'Teaching Whiteboard',
    category: 'EdTech & Live Instruction',
    badge: 'NEW LAUNCH • DESKTOP APP',
    headline: 'Infinite-Canvas Teaching Whiteboard Built for Educators, Live Trainers & Stylus Pens',
    seoTitle: 'Teaching Whiteboard Software for Educators & Labs | RKMIDIGILABS',
    seoDescription: 'Offline-first infinite-canvas Teaching Whiteboard with O(1) Bezier ink, stylus pen parity, and independent text/drawing drag for instructors.',
    summary: 'Offline-first PyQt6 infinite-scroll teaching whiteboard with zero-lag ink smoothing, full stylus pen parity, independent text and drawing movement, and crisp cursor feedback.',
    description: 'Built specifically for live screen-sharing classes, IT & GRC workshops, and engineering bootcamps. Unlike heavy browser boards that lag or swallow stylus taps on toolbars, RKMIDIGILABS Teaching Whiteboard runs locally on Windows with O(1) incremental quadratic Bezier smoothing (1,000 points in 0.04s), continuous infinite scroll in all directions, and completely independent object selection so dragged text never clashes with ink sketches.',
    previewKind: 'whiteboard',
    deploymentModel: 'Offline Windows Desktop (.exe / Portable ZIP)',
    startingPriceLabel: 'Free Educator Trial • Team Licenses Available',
    targetAudience: [
      'Corporate IT, Cybersecurity & GRC Trainers delivering live Zoom / Teams bootcamps',
      'University Faculty, Coding Mentors & STEM Instructors using graphics tablets',
      'Technical Architects sketching live system diagrams and compliance flows'
    ],
    standardsAndTech: [
      'Python 3.11 + PyQt6 Native Canvas',
      'O(1) Quadratic Bezier Ink Smoothing (0.04s / 1,000 pts)',
      '100% Stylus TabletEvent Parity',
      'CrossCursor (+) & Adaptive Drag/Resize Cursors',
      'Infinite Non-Blocking Scroll Scene',
      'Board Buddy Co-Teacher Ready'
    ],
    features: [
      {
        title: 'Independent Text & Ink Objects',
        description: 'Type, paste, move, and resize rich text blocks separately from freehand drawings or shapes without clashing layers or locking the lower canvas.',
        metricBadge: 'Zero Object Clash'
      },
      {
        title: 'Adaptive Precision Cursors',
        description: 'Dynamic visual cursors automatically adapt across CrossCursor (+) draw mode, move handles, resize anchors, pan hand, and text edit cursors.',
        metricBadge: 'Mouse + Pen Parity'
      },
      {
        title: 'True Infinite Scrolling Canvas',
        description: 'Scroll smoothly past long code walkthroughs or architecture notes in any direction — mouse wheel and trackpad scrolling never stall over pasted text.',
        metricBadge: '0.04s Ink Engine'
      },
      {
        title: 'Stylus-Safe Floating Toolbars',
        description: 'Hardware stylus taps on Eraser, Shapes, Font Tray, Zoom Pill, and Undo/Redo (Ctrl+Z / Ctrl+Y) capture cleanly without leaking accidental ink strokes.',
        metricBadge: 'Single-Key Shortcuts'
      }
    ],
    useCases: [
      'Sketching ISO 27001 / cloud network diagrams beside pasted audit text during live classes',
      'Writing math/algorithm steps with a Wacom or XP-Pen tablet over infinite vertical space',
      'Recording crisp offline YouTube & course tutorials without internet latency'
    ],
    faqs: [
      {
        question: 'Does RKMIDIGILABS Teaching Whiteboard require internet or Node.js?',
        answer: 'No. It runs 100% offline as a standalone native Windows desktop application built in Python/PyQt6, eliminating cloud latency during live classes.'
      },
      {
        question: 'Can I drag typed text and hand-drawn diagrams independently?',
        answer: 'Yes. Every pasted text container and ink/shape stroke is stored as a separate interactive scene object with dedicated move, resize, and selection states.'
      },
      {
        question: 'Do graphics tablet stylus pens work reliably on toolbar buttons?',
        answer: 'Yes. Stylus tablet events over floating toolbars and formatting trays are captured explicitly so switching between Pen, Eraser, Shapes, and Text never leaves stray ink marks.'
      }
    ],
    keywords: [
      'Teaching Whiteboard software',
      'interactive whiteboard for online teaching',
      'offline infinite canvas whiteboard Windows',
      'stylus pen whiteboard for teachers India',
      'RKMIDIGILABS Teaching Whiteboard'
    ],
    relatedLinks: [
      { label: 'Corporate & Live Training', href: '/corporate-training' },
      { label: 'Cybersecurity Video Academy', href: '/videos' },
      { label: 'Request Live Demo', href: '/#book-meeting' }
    ],
    linkedinPostDraft: `Thrilled to spotlight the RKMIDIGILABS Teaching Whiteboard — engineered for instructors, IT trainers, and GRC educators tired of sluggish browser canvases.\n\n• Infinite non-blocking canvas scroll with O(1) Bezier ink smoothing\n• Full stylus pen & mouse parity across floating toolbars and formatting trays\n• Independent text & drawing objects with adaptive drag/resize/draw cursors\n• 100% offline Windows desktop app — zero lag during Zoom or Teams sessions\n\nExplore features or book a walkthrough: https://rkmidigilabs.vercel.app/products/teaching-whiteboard\n\n#EdTech #OnlineTeaching #CybersecurityTraining #RKMIDIGILABS`
  },
  {
    id: 'prod-rmf-tool',
    slug: 'risk-management-framework-tool',
    name: 'RMF Workbench — Risk Management Framework Tool',
    shortName: 'Risk Management Framework Tool',
    category: 'Enterprise Risk & NIST RMF',
    badge: 'NEW LAUNCH • NIST RMF WORKBENCH',
    headline: 'Structured 7-Step NIST SP 800-37 Risk Management Framework Workbench',
    seoTitle: 'Risk Management Framework Tool (NIST SP 800-37) | RKMIDIGILABS',
    seoDescription: 'Offline-first Risk Management Framework Tool covering Prepare through Monitor with NIST SP 800-53 Rev 5 mapping and portable .rmf.json records.',
    summary: 'Offline-first desktop Risk Management Framework Tool organizing Prepare, Categorize, Select, Implement, Assess, Authorize, and Monitor workflows with portable .rmf.json project files.',
    description: 'Stop managing complex NIST RMF authorization packages across disconnected spreadsheets. RMF Workbench provides a unified 7-step operational workspace aligned with NIST SP 800-37 Rev. 2, NIST SP 800-53 Rev. 5, SP 800-53B baselines, SP 800-53A assessment procedures, and OSCAL-ready structures — packaged in an audit-friendly desktop workbench with portable .rmf.json persistence.',
    previewKind: 'rmf',
    deploymentModel: 'Offline-First Windows Desktop (RMF-Workbench.exe)',
    startingPriceLabel: 'Enterprise & Consultant Licensing',
    targetAudience: [
      'Information System Security Officers (ISSOs), CISOs & Authorization Officials',
      'GRC Consultants delivering NIST SP 800-37 / 800-53 authorization packages',
      'Regulated SaaS, FinTech & Defense Suppliers building SSP & POA&M trails'
    ],
    standardsAndTech: [
      'NIST RMF — SP 800-37 Rev. 2 (All 7 Steps)',
      'NIST SP 800-53 Rev. 5 & SP 800-53B Baselines',
      'NIST SP 800-53A Rev. 5 Assessment Procedures',
      'OSCAL Machine-Readable Content Roadmap',
      'Portable .rmf.json Project Records',
      'SSP, SAP, SAR & POA&M Artifact Architecture'
    ],
    features: [
      {
        title: 'End-to-End 7-Step RMF Navigation',
        description: 'Dedicated workspaces for Prepare, Categorize, Select, Implement, Assess, Authorize, and Monitor with live step completion tracking and decision logs.',
        metricBadge: '7 RMF Lifecycle Steps'
      },
      {
        title: 'Portable .rmf.json Project Files',
        description: 'Save and reopen complete system authorization workspaces locally as structured JSON records — ideal for air-gapped audits and peer reviews.',
        metricBadge: 'Zero Cloud Lock-In'
      },
      {
        title: 'NIST 800-53 & OSCAL Alignment',
        description: 'Built around SP 800-53 Rev. 5 control families, 800-53B baselines, and 800-53A assessment criteria for defensible System Security Plans (SSP).',
        metricBadge: 'Audit-Ready Schema'
      },
      {
        title: 'RMF Authorization Package Tracking',
        description: 'Centralized visibility for System Security Plans (SSP), Security Assessment Plans (SAP), Security Assessment Reports (SAR), and POA&M milestones.',
        metricBadge: 'SSP • SAP • SAR • POA&M'
      }
    ],
    useCases: [
      'Structuring multi-cloud security authorizations under NIST SP 800-37 Rev. 2',
      'Mapping organizational controls cleanly from Prepare through Continuous Monitor',
      'Preserving portable audit decisions for internal and external security assessors'
    ],
    faqs: [
      {
        question: 'Which NIST publications does the Risk Management Framework Tool support?',
        answer: 'RMF Workbench models the full 7-step lifecycle of NIST SP 800-37 Rev. 2 alongside NIST SP 800-53 Rev. 5, SP 800-53B baselines, SP 800-53A Rev. 5 assessment procedures, and OSCAL roadmap structures.'
      },
      {
        question: 'How are RMF projects stored and shared across audit teams?',
        answer: 'Each system workspace exports and reloads as a portable .rmf.json project file without requiring external cloud databases or internet exposure.'
      },
      {
        question: 'Can RMF Workbench help prepare SSP, SAR, and POA&M documentation?',
        answer: 'Yes. Every lifecycle step captures structured control decisions and status records aligned directly with SSP, SAP, SAR, and POA&M authorization deliverables.'
      }
    ],
    keywords: [
      'Risk Management Framework tool',
      'NIST SP 800-37 software',
      'NIST 800-53 Rev 5 RMF workbench',
      'SSP SAP SAR POAM management software',
      'RKMIDIGILABS RMF Workbench'
    ],
    relatedLinks: [
      { label: 'Enterprise Risk & GRC Services', href: '/services' },
      { label: 'GRC Audit Report & Benchmarks', href: '/grc-audit-report' },
      { label: 'Book an RMF Demo', href: '/#book-meeting' }
    ],
    linkedinPostDraft: `Managing NIST RMF authorizations in static spreadsheets slows down audits and breaks traceability.\n\nMeet RKMIDIGILABS RMF Workbench — our offline-first Risk Management Framework Tool covering all 7 steps of NIST SP 800-37 Rev. 2:\n• Prepare → Categorize → Select → Implement → Assess → Authorize → Monitor\n• Aligned with NIST SP 800-53 Rev. 5, 800-53B, 800-53A & OSCAL\n• Portable .rmf.json records supporting SSP, SAP, SAR & POA&M workflows\n\nSee the workbench or request a demo: https://rkmidigilabs.vercel.app/products/risk-management-framework-tool\n\n#NISTRMF #RiskManagement #GRC #CybersecurityCompliance #RKMIDIGILABS`
  },
  {
    id: 'prod-aigp-tool',
    slug: 'aigp-tool',
    name: 'RKMIDIGILABS AIGP Tool & AI Governance Cloud',
    shortName: 'AIGP Tool',
    category: 'AI Governance & Compliance',
    badge: 'NEW LAUNCH • 100% AIGP VALIDATED',
    headline: '12-Module Enterprise AI Governance & IAPP AIGP Lifecycle Platform',
    seoTitle: 'AIGP Tool & ISO 42001 AI Governance Software | RKMIDIGILABS',
    seoDescription: 'Enterprise AIGP Tool covering all 4 IAPP AIGP domains, 8 AI lifecycle gates, 5x5 risk heatmaps, EU AI Act classification, ISO 42001 & SHAP bias testing.',
    summary: 'Complete 12-module AI Governance Cloud aligned to the 4 IAPP AIGP Domains, ISO/IEC 42001 (AIMS), EU AI Act Annex III, and NIST AI RMF — from intake registry to retirement.',
    description: 'Built as a full-featured enterprise alternative to heavy multi-module trust platforms, RKMIDIGILABS AIGP Tool unifies an end-to-end 8-stage AI system lifecycle in one SQLite-backed application. Validated across all 22 AIGP masterclass checkpoints, 37 BoK topics, and 6 real-world enterprise case studies (HR screening, GenAI support bots, lending models, healthcare SaMD, internal copilots, and agentic procurement).',
    previewKind: 'aigp',
    deploymentModel: 'Desktop Executable + Enterprise Cloud Workspace',
    startingPriceLabel: 'Practitioner & Enterprise Plans Available',
    targetAudience: [
      'Chief AI Officers, AIGP-Certified Leads & AI Ethics Committees',
      'Compliance Teams implementing ISO/IEC 42001 & EU AI Act High-Risk FRIA',
      'ML Engineering Leads tracking bias, PSI model drift & incident CAPA'
    ],
    standardsAndTech: [
      'IAPP AIGP 4 Domains & 37 BoK Topics',
      'ISO/IEC 42001 (AIMS) & ISO/IEC 42005 / 22989',
      'EU AI Act Risk Tiers & Article 50 Transparency',
      'NIST AI RMF 1.0 (Govern, Map, Measure, Manage)',
      '5x5 Inherent vs Residual AI Risk Heatmap',
      'DIR Bias, SHAP Interpretability & PSI Drift Telemetry'
    ],
    features: [
      {
        title: '8-Stage AI System Lifecycle Register',
        description: 'Governs every AI asset from System Registration, Risk & Data Assessment through Dev Testing, Stage-Gate Approval, Post-Market Monitoring, CAPA & Retirement.',
        metricBadge: '12 Integrated Modules'
      },
      {
        title: '13-Dimension Data & PETs Privacy Review',
        description: 'Captures lawful basis, IP copyright clearance, consent lineage, PII scrubbing controls, data representativeness, and retention schedules before training.',
        metricBadge: 'GDPR Art. 22 Ready'
      },
      {
        title: 'Stage-Gate Approvals & Model Cards',
        description: 'Tracks Disparate Impact Ratio (DIR) fairness testing, SHAP explainability, red-team logs, and mandatory human-in-the-loop oversight gates.',
        metricBadge: 'P1–P4 Incident CAPA'
      },
      {
        title: 'Multi-Framework Regulatory Crosswalk',
        description: 'Instant applicability evaluation across EU AI Act Annex III, ISO/IEC 42001 Annex A, NIST AI RMF, NYC Local Law 144, and corporate AI RACI matrices.',
        metricBadge: '6 Case Study Blueprints'
      }
    ],
    useCases: [
      'Executing Fundamental Rights Impact Assessments (FRIA) for EU AI Act High-Risk systems',
      'Maintaining central AI inventories and audit-ready Annex A evidence for ISO 42001 certification',
      'Monitoring GenAI chatbots & agentic workflows for hallucination, prompt injection & PII drift'
    ],
    faqs: [
      {
        question: 'How does the RKMIDIGILABS AIGP Tool map to IAPP AIGP & ISO 42001?',
        answer: 'All 12 application modules are validated against the 4 official IAPP AIGP Domains and 37 Body of Knowledge topics, generating ISO/IEC 42001 certifiable evidence and EU AI Act records directly.'
      },
      {
        question: 'Can it evaluate custom GenAI, Agentic AI, HR, FinTech, and Healthcare models?',
        answer: 'Yes. It ships with 6 pre-validated end-to-end enterprise case study blueprints spanning resume screening, GenAI support bots, lending models, clinical SaMD, internal copilots, and autonomous agents.'
      },
      {
        question: 'What metrics and tests can AI Governance leads record inside the tool?',
        answer: 'Teams log 5x5 inherent/residual risk scores, Disparate Impact Ratio (DIR) fairness audits, SHAP interpretability evidence, Population Stability Index (PSI) drift checks, and P1–P4 CAPA timelines.'
      }
    ],
    keywords: [
      'AIGP tool',
      'AI governance software platform',
      'ISO 42001 compliance software India',
      'EU AI Act FRIA risk assessment tool',
      'IAPP AIGP lifecycle tool RKMIDIGILABS'
    ],
    relatedLinks: [
      { label: 'ISO 42001 & EU AI Act Frameworks', href: '/frameworks' },
      { label: 'AIGP Masterclass Courses', href: '/courses' },
      { label: 'Request AIGP Tool Demo', href: '/#book-meeting' }
    ],
    linkedinPostDraft: `Organizations deploying GenAI and autonomous agents need real lifecycle governance — not static policy PDFs.\n\nIntroducing the RKMIDIGILABS AIGP Tool & AI Governance Cloud:\n• 12 validated modules mapped to all 4 IAPP AIGP Domains & 37 BoK topics\n• 8-stage lifecycle registry from intake & 5x5 AI risk heatmap to retirement\n• Built-in EU AI Act Annex III / Art. 50, ISO/IEC 42001 & NIST AI RMF crosswalks\n• DIR bias audits, SHAP evidence, PSI drift telemetry & P1–P4 CAPA tracking\n\nExplore the platform: https://rkmidigilabs.vercel.app/products/aigp-tool\n\n#AIGP #AIGovernance #ISO42001 #EUAIAct #NISTAIRMF #RKMIDIGILABS`
  },
  {
    id: 'prod-soc-tool',
    slug: 'soc-tool',
    name: 'RKMIDIGILABS Cyber-SOC Tool & Telemetry Lab',
    shortName: 'SOC Tool',
    category: 'Security Operations & Threat Telemetry',
    badge: 'NEW LAUNCH • INTERACTIVE LIVE LAB',
    headline: 'Interactive Cyber-SOC Telemetry Tool, SIEM Triage & Attack Containment Simulator',
    seoTitle: 'Cyber-SOC Tool, SIEM Lab & Attack Telemetry | RKMIDIGILABS',
    seoDescription: 'Live interactive Cyber-SOC Tool simulating throttled cloud cryptojacking, AiTM MFA bypass, eBPF kernel socket drops, and SOC 2 CC6.1 enforcement.',
    summary: 'Browser-native Virtual Cyber-SOC v4.2 and telemetry workbench simulating live attack kill chains, kernel XDP socket drops (14 ms containment), and SOC 2 / ISO 27001 control enforcement.',
    description: 'Security operations teams and executive buyers need to see exactly how stealth threats evade legacy alerts before choosing defensive controls. RKMIDIGILABS Cyber-SOC Tool combines an interactive live browser SOC terminal with production eBPF kernel telemetry modeling — demonstrating how 64.2% CPU cryptojacking, AiTM cookie hijacking, shadow AI probing, and deepfake pretexting are detected and stopped at kernel speed.',
    previewKind: 'soc',
    deploymentModel: 'Live Web App (/telemetry) + Corporate Training Lab',
    startingPriceLabel: 'Free Interactive Preview • Enterprise SOC Audits & Training',
    targetAudience: [
      'SOC Managers, SIEM Engineers & Blue-Team Incident Responders',
      'CISOs evaluating eBPF/XDP containment, FIDO2 WebAuthn & SOC 2 Type II readiness',
      'Corporate Security Training Cohorts practicing alert triage & defense'
    ],
    standardsAndTech: [
      'Virtual Cyber-SOC v4.2 Engine',
      'Kernel eBPF / XDP Socket Drop (14 ms)',
      'SOC 2 Type II (CC6.1) Control Mapping',
      'ISO/IEC 27001:2022 Annex A.8 & DPDP Act',
      'Cloud Cryptojacking (+398%) & AiTM (92%) Modeling',
      'Wazuh / Splunk SIEM Triage Workflows'
    ],
    features: [
      {
        title: 'Live Multi-Vector Attack Telemetry',
        description: 'Inspect step-by-step adversary execution logs for throttled cloud cryptojacking, Adversary-in-the-Middle token theft, model inversion, and social pretexting.',
        metricBadge: '4 Active Vectors'
      },
      {
        title: '14 ms Kernel XDP Defense Simulation',
        description: 'Switch instantaneously from compromised telemetry to hardened kernel eBPF / XDP socket drops and phishing-resistant WebAuthn policy enforcement.',
        metricBadge: '14 ms Containment'
      },
      {
        title: 'Compliance-Linked Remediation Code',
        description: 'Every simulated attack pairs directly with verifiable GRC control language and technical policy examples mapped to SOC 2 CC6.1 and ISO 27001.',
        metricBadge: 'SOC 2 & ISO 27001'
      },
      {
        title: 'Zero-Friction Executive Education',
        description: 'Runs directly inside any modern browser to brief boards, align IT security with compliance teams, and train SOC L1/L2 analysts.',
        metricBadge: 'Live In-Browser'
      }
    ],
    useCases: [
      'Demonstrating why legacy 80% CPU thresholds miss modern cloud cryptojacking miners',
      'Validating why FIDO2 origin-bound passkeys stop 92% of AiTM MFA bypass toolkits',
      'Training corporate SOC analysts and preparing for Cyber GRC Exposure Audits'
    ],
    faqs: [
      {
        question: 'Can I test the RKMIDIGILABS SOC Tool live right now?',
        answer: 'Yes. The Virtual Cyber-SOC v4.2 Simulator runs live in your browser on our Telemetry & Core Computations hub so teams can test attack chains and kernel defenses firsthand.'
      },
      {
        question: 'How does the SOC Tool connect technical alerts to SOC 2 & ISO 27001?',
        answer: 'Each simulated scenario maps socket/process telemetry directly to SOC 2 Type II (CC6.1) access and monitoring controls and ISO 27001 technical safeguards.'
      },
      {
        question: 'Does RKMIDIGILABS offer hands-on SIEM & SOC training with this tool?',
        answer: 'Yes. Our Cyber-SOC Tool pairs directly with our Practical Cybersecurity Track, SIEM Clip Vault, and Corporate Cybersecurity Training programs.'
      }
    ],
    keywords: [
      'SOC tool India',
      'virtual cybersecurity SOC simulator',
      'SIEM triage and eBPF defense tool',
      'SOC 2 CC6.1 compliance simulator',
      'RKMIDIGILABS Cyber SOC Tool'
    ],
    relatedLinks: [
      { label: 'Launch Live Virtual SOC Lab', href: '/telemetry#virtual-cybersecurity-app' },
      { label: 'Request Cyber GRC Audit', href: '/telemetry#request-cyber-grc-audit' },
      { label: 'SIEM & VAPT Flagship Course', href: '/courses/enterprise-soc-vapt-threat-hunting-flagship' }
    ],
    liveTryHref: '/telemetry#virtual-cybersecurity-app',
    liveTryLabel: 'Launch Live SOC Simulator Now →',
    linkedinPostDraft: `Why do legacy SIEM dashboards stay "GREEN" while cloud cryptojackers throttle CPU at 64.2% or AiTM proxies steal active MFA sessions?\n\nTest it live inside the RKMIDIGILABS Cyber-SOC Tool:\n• Simulate 4 real threat vectors (Cryptojacking +398%, AiTM MFA Hijack 92%, Model Inversion 73%, Deepfake Vishing 84%)\n• Inspect live split-pane kernel eBPF / XDP socket drops (14 ms containment)\n• Map defenses directly to SOC 2 Type II (CC6.1) & ISO 27001 Annex A\n\nTry it live or explore specs: https://rkmidigilabs.vercel.app/products/soc-tool\n\n#SOC #Cybersecurity #SIEM #ZeroTrust #SOC2 #RKMIDIGILABS`
  },
  {
    id: 'prod-rpa-grc-tool',
    slug: 'rpa-grc-tool',
    name: 'RKMIDIGILABS RPA GRC Automation Tool',
    shortName: 'RPA GRC Tool',
    category: 'GRC Automation & Evidence Bots',
    badge: 'NEW LAUNCH • RPA GRC ENGINE',
    headline: 'Automated RPA Evidence Collection, 5x5 Risk Heatmaps & Stage-Gate GRC Platform',
    seoTitle: 'RPA GRC Tool — Automated Compliance & Risk Engine | RKMIDIGILABS',
    seoDescription: 'RPA GRC Tool combining local/API FastAPI evidence bots, fail-closed SHA hashing, 5x5 risk heatmaps, CSV audit exports & 5-gate project control.',
    summary: 'Hybrid browser + FastAPI/SQLite RPA GRC Automation Tool combining automated evidence hashing & health bots, live 5x5 residual-risk heatmaps, CSV exports, and 5-gate governance.',
    description: 'Manual evidence chasing burns compliance teams every audit quarter. RKMIDIGILABS RPA GRC Tool pairs a clean local-first browser workspace with a FastAPI + SQLite governance engine (RegalNova Control Architecture) to execute fail-closed automated evidence hashing, continuous risk scoring, immutable audit event logging, CSV compliance exports, and 5-gate project GRC approvals — never faking disconnected integrations.',
    previewKind: 'rpa',
    deploymentModel: 'Offline Browser MVP + Local FastAPI / SQLite Service',
    startingPriceLabel: 'Team & Enterprise Automation Licensing',
    targetAudience: [
      'Enterprise GRC Directors replacing manual spreadsheet evidence chases',
      'Internal Audit Teams needing immutable logs & SHA-verified evidence records',
      'IT Project Management & Vendor Governance Leads enforcing stage-gate controls'
    ],
    standardsAndTech: [
      'FastAPI + SQLite Immutable Audit Engine',
      'Fail-Closed RPA Evidence Hashing & Health Bots',
      'Live 5x5 Residual Risk Heatmap & 90-Day Trends',
      'Honest Integration Catalog & CSV Compliance Export',
      '5-Gate Project GRC Lifecycle (95% Training Gate)',
      'Optional scikit-learn / TensorFlow Risk Scoring'
    ],
    features: [
      {
        title: 'Fail-Closed RPA Evidence Automation',
        description: 'Executes approved automated jobs for evidence-file SHA hashing, metadata verification, and service health checks while failing closed and logging unsupported tasks.',
        metricBadge: 'Immutable Audit Log'
      },
      {
        title: 'Executive 5x5 Risk Heatmap & Trends',
        description: 'Interactive 5x5 likelihood/impact matrix with instant cell filtering, 90-day vulnerability history curves, and automated compliance donut posture.',
        metricBadge: 'Live KPI Telemetry'
      },
      {
        title: '5-Gate Project Control Governance',
        description: 'Enforces Initiation, Design Approval, Build & Test, Go-Live Sign-Off (>=95% staff training threshold), and Handover across IT/cloud vendor rollouts.',
        metricBadge: 'RegalNova Control Ready'
      },
      {
        title: 'Honest Disconnected Connector Architecture',
        description: 'Explicitly labels disconnected vs API-live ITSM/SIEM integrations and lets auditors export verified browser/SQLite records to clean CSV packages anytime.',
        metricBadge: '1-Click CSV Export'
      }
    ],
    useCases: [
      'Automating recurring ISO 27001 / SOC 2 evidence file integrity checks and health audits',
      'Governing multi-vendor cloud migrations across 5 compliance stage gates',
      'Generating executive risk registers and residual risk heatmaps without SaaS lock-in'
    ],
    faqs: [
      {
        question: 'What does the RPA engine automate inside RKMIDIGILABS RPA GRC Tool?',
        answer: 'It runs fail-closed RPA jobs for evidence file hashing/metadata validation and service health checks, writing every execution outcome to an immutable SQLite audit log.'
      },
      {
        question: 'Can it run offline without deploying heavy PostgreSQL infrastructure?',
        answer: 'Yes. It runs either zero-install in local browser mode or API-backed via lightweight Python FastAPI + SQLite on localhost, keeping teams productive cleanly.'
      },
      {
        question: 'Does it include project-level GRC stage gates and CSV reporting?',
        answer: 'Yes. Built on the RegalNova Project Control Framework, it enforces 5 formal stage gates and exports clean CSV compliance reports directly from stored records.'
      }
    ],
    keywords: [
      'RPA GRC tool',
      'automated compliance evidence software',
      'GRC robotic process automation platform',
      'enterprise risk heatmap CSV export tool',
      'RKMIDIGILABS RPA GRC'
    ],
    relatedLinks: [
      { label: 'ServiceNow GRC & Automation Training', href: '/courses' },
      { label: 'Enterprise Case Studies', href: '/case-studies' },
      { label: 'Schedule RPA GRC Walkthrough', href: '/#book-meeting' }
    ],
    linkedinPostDraft: `Tired of chasing screenshots across emails every SOC 2 and ISO 27001 audit cycle?\n\nDiscover the RKMIDIGILABS RPA GRC Automation Tool:\n• Fail-closed RPA evidence hashing & health checks via FastAPI + SQLite\n• Live 5x5 residual-risk heatmaps, 90-day trend telemetry & CSV audit export\n• Built-in 5-gate project GRC workflow (Initiation to Go-Live >=95% compliance)\n• Immutable audit event trail with zero fabricated connector metrics\n\nExplore architecture & book a live walkthrough: https://rkmidigilabs.vercel.app/products/rpa-grc-tool\n\n#GRCAutomation #RPA #ComplianceAutomation #SOC2 #ISO27001 #RKMIDIGILABS`
  }
];
