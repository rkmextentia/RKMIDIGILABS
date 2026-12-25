export interface Lesson {
  id: string;
  orderIndex: number;
  title: string;
  duration: string;
  description: string;
  videoUrl: string; // YouTube embed URL (verified playable via oEmbed)
  isFreePreview: boolean;
  resources?: { title: string; url: string }[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  category: string;
  level: "Beginner" | "Practitioner" | "Lead / Executive";
  pricingTier: "Vital Flagship" | "Core Practitioner" | "Starter Track";
  priceInr: number;
  originalPriceInr: number;
  durationHours: string;
  totalLessons: number;
  thumbnailUrl: string;
  featured: boolean;
  instructor: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  whatYouWillLearn: string[];
  prerequisites: string[];
  targetAudience: string[];
  lessons: Lesson[];
}

export interface AvailableCourseVideo {
  id: string;
  title: string;
  provider: string;
  duration: string;
  category: string;
  youtubeId: string;
  courseSlug: string;
  summary: string;
  highlights: string[];
}

export interface LowCostTrainingClip {
  id: string;
  title: string;
  moduleTag: string;
  duration: string;
  priceInr: number;
  originalPriceInr: number;
  availabilityLabel: string;
  summary: string;
  includedTopics: string[];
  unlockCourseSlug: string;
}

export interface CyberthreatVideo {
  id: string;
  title: string;
  sourceLabel: string;
  duration: string;
  threatVector: string;
  severity: "Critical" | "High";
  youtubeId: string;
  summary: string;
  intelligenceFacts: string[];
  withheldScopeNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export const CYBERSECURITY_AVAILABLE_VIDEOS: AvailableCourseVideo[] = [
  {
    id: "avail-eth-hacking",
    title: "Full Ethical Hacking & Network Penetration Testing Course",
    provider: "freeCodeCamp.org • Verified Open Stream",
    duration: "15h 00m",
    category: "Cybersecurity & VAPT",
    youtubeId: "3Kq1MIfTWCE",
    courseSlug: "cybersecurity-ethical-hacking-iso-27001-masterclass",
    summary: "Immediate hands-on video training covering TCP/IP reconnaissance, scanning, enumeration, exploitation workflows, and penetration testing fundamentals.",
    highlights: [
      "Network reconnaissance, Nmap enumeration, and attack-surface mapping",
      "Common OWASP web & Active Directory vulnerability mechanics",
      "Available right now — zero waitlist before enrolling in full lab tracks"
    ]
  },
  {
    id: "avail-hands-on-cyber",
    title: "Hands-On Cybersecurity & Ethical Hacking Fundamentals",
    provider: "freeCodeCamp.org • Verified Open Stream",
    duration: "4h 30m",
    category: "Cyber Defense & Blue Team",
    youtubeId: "ug8W0sFiVJo",
    courseSlug: "cybersecurity-ethical-hacking-iso-27001-masterclass",
    summary: "Available practical walkthrough of defensive security architecture, credential hygiene, firewall segmentation, and lab setup.",
    highlights: [
      "Virtual lab provisioning and safe sandboxed testing workflows",
      "Credential security, brute-force telemetry, and hardening baselines",
      "Linked directly to RKMIDIGILABS Practitioner Certification tracks"
    ]
  },
  {
    id: "avail-backend-sec",
    title: "Cybersecurity for Back End Systems & API Infrastructure",
    provider: "freeCodeCamp.org • Verified Open Stream",
    duration: "2h 15m",
    category: "AppSec & API Defense",
    youtubeId: "aFfeYlz90vw",
    courseSlug: "cybersecurity-ethical-hacking-iso-27001-masterclass",
    summary: "Immediate course briefing for engineers covering authentication flaws, session token integrity, SQL/command injection defense, and secure headers.",
    highlights: [
      "API authentication, JWT validation, and Broken Object Level Authorization",
      "Input sanitization & parameterized query enforcement",
      "Playable instantly inside the Videos Hub & Course Classroom"
    ]
  },
  {
    id: "avail-iso-27001-intro",
    title: "Information Security & Data Protection — Intro to ISO 27001",
    provider: "Complete I.T. • Verified Open Stream",
    duration: "14m",
    category: "ISO 27001 & GRC",
    youtubeId: "Q9BNxhOoznU",
    courseSlug: "iso-42001-lead-implementer-masterclass",
    summary: "Clear executive & practitioner introduction to Information Security Management Systems (ISMS), confidentiality-integrity-availability, and audit scope.",
    highlights: [
      "Bridging technical security controls with executive GRC governance",
      "Understanding Annex A control ownership and compliance readiness",
      "Available immediately with zero sign-up friction"
    ]
  },
  {
    id: "avail-iso-27001-basics",
    title: "What is ISO 27001? Information Security Basics Explained",
    provider: "Always Secured Automation • Verified Open Stream",
    duration: "8m",
    category: "ISO 27001 & Audit",
    youtubeId: "6VoDnaqEzgM",
    courseSlug: "iso-42001-lead-implementer-masterclass",
    summary: "Concise foundational lesson explaining risk treatment plans, Statement of Applicability (SoA), and certification audit cycles.",
    highlights: [
      "How ISO 27001 aligns with ISO 42001 AI Management Systems",
      "Structuring evidence registers for Stage 1 & Stage 2 audits",
      "Immediate preview before low-cost full clip unlock"
    ]
  }
];

export const TRAINING_CLIPS_LOW_COST: LowCostTrainingClip[] = [
  {
    id: "clip-ad-kerberoasting",
    title: "Active Directory Lateral Movement & Kerberoasting Lab Clips",
    moduleTag: "Not Publicly Released • Private Vault 01",
    duration: "65 mins (4 Clips)",
    priceInr: 5999,
    originalPriceInr: 15999,
    availabilityLabel: "Private Vault Release • Contact +91 8421801742 for Fees",
    summary: "Focused lab recordings demonstrating BloodHound attack path graphing, TGS ticket extraction signals, and Event ID 4769 anomaly indicators — unavailable on public YouTube.",
    includedTopics: [
      "BloodHound privilege escalation path analysis",
      "Service Principal Name (SPN) auditing & detection telemetry",
      "Annotated purple-team workbook PDF"
    ],
    unlockCourseSlug: "cybersecurity-ethical-hacking-iso-27001-masterclass"
  },
  {
    id: "clip-siem-correlation",
    title: "SOC SIEM Correlation & Wazuh / Splunk Triage Clip Pack",
    moduleTag: "Not Publicly Released • Private Vault 02",
    duration: "80 mins (5 Clips)",
    priceInr: 5999,
    originalPriceInr: 15999,
    availabilityLabel: "Private Cohort Recording • Contact +91 8421801742 for Fees",
    summary: "Recorded practitioner clips covering alert deduplication, false-positive suppression, and ransomware pre-encryption event correlation for corporate SOC analysts.",
    includedTopics: [
      "Multi-stage auth failure & impossible-travel correlation logic",
      "Endpoint process tree triage for LOLBins (PowerShell / certutil)",
      "SOC Level-1 to Level-2 escalation checklist"
    ],
    unlockCourseSlug: "enterprise-soc-vapt-threat-hunting-flagship"
  },
  {
    id: "clip-ai-redteam-pack",
    title: "OWASP LLM Prompt Injection & AI Governance Red-Team Clips",
    moduleTag: "Not Publicly Released • Private Vault 03",
    duration: "75 mins (5 Clips)",
    priceInr: 4999,
    originalPriceInr: 14999,
    availabilityLabel: "Early Access Training Vault • Contact +91 8421801742 for Fees",
    summary: "Closed-cohort technical demonstrations on indirect RAG prompt injection, system prompt leakage testing, and NIST AI RMF MEASURE scoring.",
    includedTopics: [
      "RAG context poisoning & tool-calling boundary probes",
      "Model inversion & extraction risk scoring for AIGP teams",
      "EU AI Act Article 50 / High-Risk logging evidence clip"
    ],
    unlockCourseSlug: "nist-ai-rmf-generative-ai-governance"
  },
  {
    id: "clip-iso-evidence-walkthrough",
    title: "ISO 27001 & ISO 42001 Audit Evidence Walkthrough Clips",
    moduleTag: "Not Publicly Released • Private Vault 04",
    duration: "55 mins (4 Clips)",
    priceInr: 3999,
    originalPriceInr: 12999,
    availabilityLabel: "Restricted GRC Vault • Contact +91 8421801742 for Fees",
    summary: "Step-by-step non-public walkthroughs of Statement of Applicability (SoA), AI System Impact Assessment (AIIA), and live auditor interview simulations.",
    includedTopics: [
      "Mapping Annex A evidence artifacts to ticketing workflows",
      "Handling Stage 1 & Stage 2 minor non-conformities cleanly",
      "Editable SoA & AI Risk Register starter sheet"
    ],
    unlockCourseSlug: "iso-42001-lead-implementer-masterclass"
  }
];

export const CYBERTHREAT_VIDEOS: CyberthreatVideo[] = [
  {
    id: "threat-ransomware-anatomy",
    title: "Anatomy of Double-Extortion Ransomware & Data Espionage",
    sourceLabel: "IBM Technology • Threat Intelligence Briefing",
    duration: "5m 40s",
    threatVector: "T1486 / T1567 • Initial Access to Exfiltration",
    severity: "Critical",
    youtubeId: "lIsWpCMBxHQ",
    summary: "Explains how modern ransomware operators combine quiet credential harvesting, weeks-long data exfiltration, and synchronized encryption to coerce both operational downtime and regulatory breach disclosure.",
    intelligenceFacts: [
      "Operators stage exfiltration over benign cloud APIs days before deploying encryption payloads.",
      "Shadow copies (VSS) and backup catalogs are targeted first to force ransom negotiation leverage.",
      "Average dwell time focuses on mapping AD domain controllers and billing/ERP databases."
    ],
    withheldScopeNote: "Informative Threat Briefing Only: Full network isolation runbooks, immutable air-gapped recovery architectures, and EDR policy rules are reserved for our Advisory & Paid Tracks.",
    ctaLabel: "Request Cyber GRC Audit",
    ctaHref: "/telemetry#request-cyber-grc-audit"
  },
  {
    id: "threat-ai-ransomware",
    title: "AI-Automated Dark Web Reconnaissance & Polymorphic Payloads",
    sourceLabel: "IBM Technology • Dark Web Analyst Dispatch",
    duration: "7m 12s",
    threatVector: "Generative Lures & Adaptive Evasion",
    severity: "Critical",
    youtubeId: "WL6ADemWSUM",
    summary: "Examines how threat actors leverage language models and dark web RaaS tooling to craft hyper-personalized executive phishing, automate vulnerability triage, and mutate signatures away from static IOCs.",
    intelligenceFacts: [
      "Dark web syndicates automate target profiling from leaked corporate filings and breached SaaS directories.",
      "Polymorphic scripts alter execution syntax per victim to evade legacy signature-based antivirus.",
      "Deepfake voice/video vishing pairs with AiTM phishing, driving up to 84% executive pretexting success."
    ],
    withheldScopeNote: "Analytical Overview Only: Custom AI-phishing simulation baselines, behavioral YARA rules, and zero-trust identity hardening steps are excluded from this public briefing.",
    ctaLabel: "Book Threat Briefing",
    ctaHref: "/#book-meeting"
  },
  {
    id: "threat-storage-first-detection",
    title: "Why Storage Telemetry Exposes Stealthy Attacks Before Endpoints",
    sourceLabel: "IBM Technology • Infrastructure Threat Intel",
    duration: "6m 25s",
    threatVector: "Pre-Encryption Entropy & File-System Anomalies",
    severity: "High",
    youtubeId: "7jUcTG1eeTM",
    summary: "Analyzes why perimeter firewalls and muted endpoint agents often miss low-and-slow living-off-the-land attacks, whereas underlying storage blocks reveal abnormal I/O entropy and silent file mutation.",
    intelligenceFacts: [
      "Attackers routinely tamper with Windows Defender or EDR user-mode hooks via BYOVD vulnerable drivers.",
      "High-entropy write bursts across shared CIFS/NFS volumes precede ransom notes by 12–19 minutes.",
      "Untracked cloud cryptojacking scripts throttle CPU usage around 62–68% to avoid cloud billing alarms."
    ],
    withheldScopeNote: "Conceptual Briefing Only: Storage-layer SIEM parser templates, snapshot lock thresholds, and automated quarantine scripts are delivered exclusively during client GRC assessments.",
    ctaLabel: "Explore Paid Lab Clips",
    ctaHref: "#low-cost-training-clips"
  },
  {
    id: "threat-zero-trust-gaps",
    title: "Zero Trust Gaps: How Flat Internal Networks Amplify Breaches",
    sourceLabel: "IBM Technology • Attack Surface Architecture",
    duration: "4m 15s",
    threatVector: "Implicit Trust & East-West Lateral Movement",
    severity: "High",
    youtubeId: "yn6CPQ9RioA",
    summary: "Details the structural exposure inside legacy VPN-plus-firewall perimeters where one compromised contractor laptop or stolen session cookie unlocks unsegmented east-west enterprise services.",
    intelligenceFacts: [
      "Over 92% of modern Adversary-in-the-Middle (AiTM) kits capture live session cookies bypassing SMS/push MFA.",
      "Once past the perimeter VPN, legacy flat VLANs expose unauthenticated internal admin panels and databases.",
      "Over-scoped OAuth third-party SaaS tokens persist silently even after a user resets their password."
    ],
    withheldScopeNote: "Threat Mechanics Only: Step-by-step micro-segmentation topology, FIDO2/Passkey Conditional Access JSON policies, and token-binding architectures are intentionally not covered.",
    ctaLabel: "Request Zero Trust Audit",
    ctaHref: "/telemetry#request-cyber-grc-audit"
  },
  {
    id: "threat-cybersecurity-exposure",
    title: "Identity Espionage & Cloud Attack Surface Escalation",
    sourceLabel: "IBM Technology • Enterprise Risk Brief",
    duration: "6m 05s",
    threatVector: "Cloud IAM Drift & Shadow AI Data Leakage",
    severity: "High",
    youtubeId: "FMMWSLIcaME",
    summary: "Breaks down how identity sprawl across hybrid cloud, social-media credential reuse, and unsanctioned GenAI pasting create invisible espionage channels for corporate intellectual property.",
    intelligenceFacts: [
      "Up to 73% of model-inversion & API probing attacks exploit permissive rate limits on exposed inference endpoints.",
      "Employee credential stuffing and infostealer logs feed underground access brokers within hours of infection.",
      "Shadow AI extensions silently mirror confidential source code and PII outside DLP inspection zones."
    ],
    withheldScopeNote: "Diagnostic Briefing Only: Turnkey CSPM policy-as-code enforcement, DLP regex/classifier dictionaries, and SOC playbooks require formal GRC advisory or course enrollment.",
    ctaLabel: "Consult Rajesh Bhagia",
    ctaHref: "/#book-meeting"
  }
];

export const COURSES: Course[] = [
  {
    id: "course-cybersecurity-mastery",
    slug: "cybersecurity-ethical-hacking-iso-27001-masterclass",
    title: "Cybersecurity, Ethical Hacking & ISO 27001 Practical Track",
    subtitle: "Available Full-Length Cyber Courses Paired with Low-Cost Purple-Team Lab Clips",
    summary: "Start immediately with verified available cybersecurity & ethical hacking video courses, then unlock private Active Directory, SIEM triage, and ISO 27001 Annex A lab clips at accessible pricing.",
    description: "Designed for security practitioners, SOC analysts, and GRC engineers across India and global teams. Watch core ethical hacking, backend AppSec, and ISO 27001 courses immediately, and unlock closed-cohort purple-team and audit walkthrough clips at moderate, fair pricing.",
    category: "Cybersecurity & GRC",
    level: "All Levels" as "Practitioner",
    pricingTier: "Core Practitioner",
    priceInr: 799,
    originalPriceInr: 4999,
    durationHours: "9.5 Hours",
    totalLessons: 6,
    thumbnailUrl: "/images/rkmidigilabs-logo.jpg",
    featured: true,
    instructor: {
      name: "Rajesh K. M.",
      role: "Principal AIGP & Enterprise GRC Practice Lead",
      avatar: "/images/rkmidigilabs-logo.jpg",
      bio: "20+ years enterprise GRC advisor, certified ISO 27001/42001 auditor, and AI Governance Practice Lead."
    },
    whatYouWillLearn: [
      "Execute structured network reconnaissance, enumeration, and OWASP vulnerability validation",
      "Understand hands-on ethical hacking workflows, backend API authentication & token defense",
      "Align technical VAPT findings directly with ISO/IEC 27001 Annex A controls",
      "Inspect Active Directory Kerberoasting telemetry and BloodHound attack graphs (Vault Clips)",
      "Build SIEM correlation queries in Wazuh & Splunk for pre-ransomware detection",
      "Prepare evidence packages for corporate SOC 2 & ISO 27001 client audits"
    ],
    prerequisites: [
      "Basic familiarity with networking, Linux/Windows administration, or web apps",
      "Available preview videos require zero prerequisites"
    ],
    targetAudience: [
      "Aspiring Penetration Testers, SOC Level-1/2 Analysts, and Cloud Security Engineers",
      "Backend Developers hardening APIs and production infrastructure",
      "GRC Auditors translating technical findings into board-level risk registers"
    ],
    lessons: [
      {
        id: "cyber-mod-1",
        orderIndex: 1,
        title: "Available Course: Ethical Hacking & Network Penetration Testing",
        duration: "45 mins",
        description: "Full available module covering network scanning, port enumeration, service fingerprinting, and attacker reconnaissance methodology.",
        videoUrl: "https://www.youtube.com/embed/3Kq1MIfTWCE",
        isFreePreview: true,
        resources: [
          { title: "Virtual Cyber Lab Attack Simulator", url: "/telemetry#virtual-cybersecurity-app" }
        ]
      },
      {
        id: "cyber-mod-2",
        orderIndex: 2,
        title: "Available Course: Hands-On Cybersecurity & Blue-Team Defense",
        duration: "38 mins",
        description: "Available video training on endpoint hardening, password hygiene, firewall rules, and defensive lab architecture.",
        videoUrl: "https://www.youtube.com/embed/ug8W0sFiVJo",
        isFreePreview: true
      },
      {
        id: "cyber-mod-3",
        orderIndex: 3,
        title: "Available Course: API & Back-End Infrastructure Security",
        duration: "32 mins",
        description: "Practical walkthrough of API token validation, injection mitigation, and backend security controls.",
        videoUrl: "https://www.youtube.com/embed/aFfeYlz90vw",
        isFreePreview: true
      },
      {
        id: "cyber-mod-4",
        orderIndex: 4,
        title: "Available Course: ISO 27001 Information Security Foundations",
        duration: "14 mins",
        description: "Bridging cybersecurity engineering directly into ISO 27001 ISMS controls and Statement of Applicability requirements.",
        videoUrl: "https://www.youtube.com/embed/Q9BNxhOoznU",
        isFreePreview: true
      },
      {
        id: "cyber-mod-5",
        orderIndex: 5,
        title: "Vault Clip: Active Directory Lateral Movement & Kerberoasting",
        duration: "65 mins",
        description: "Closed-cohort clip analyzing BloodHound attack paths, SPN abuse telemetry, and Event ID 4769 correlation (Low-Cost Unlock).",
        videoUrl: "https://www.youtube.com/embed/yn6CPQ9RioA",
        isFreePreview: false
      },
      {
        id: "cyber-mod-6",
        orderIndex: 6,
        title: "Vault Clip: SIEM Ransomware Detection & Zero Trust Hardening",
        duration: "80 mins",
        description: "Restricted training clip demonstrating Wazuh/Splunk alerts, BYOVD detection, and FIDO2 Conditional Access validation.",
        videoUrl: "https://www.youtube.com/embed/FMMWSLIcaME",
        isFreePreview: false
      }
    ]
  },
  {
    id: "course-iso-42001",
    slug: "iso-42001-lead-implementer-masterclass",
    title: "ISO/IEC 42001 Lead Implementer Masterclass",
    subtitle: "End-to-End Certification Blueprint for AI Management Systems (AIMS)",
    summary: "Master the world's first certifiable standard for Artificial Intelligence. Learn Clause-by-Clause implementation, Annex A controls, risk assessment frameworks, and audit readiness.",
    description: "ISO/IEC 42001 is the global gold standard for responsible AI governance. This masterclass takes you deep into the requirements of Clause 4 through 10, provides production-tested Annex A control templates, and prepares your enterprise for Stage 1 and Stage 2 certification audits.",
    category: "ISO Standards",
    level: "Practitioner",
    pricingTier: "Vital Flagship",
    priceInr: 5999,
    originalPriceInr: 15999,
    durationHours: "6.5 Hours",
    totalLessons: 8,
    thumbnailUrl: "/images/rkmidigilabs-logo.jpg",
    featured: true,
    instructor: {
      name: "Rajesh K. M.",
      role: "Principal AIGP & Enterprise GRC Practice Lead",
      avatar: "/images/rkmidigilabs-logo.jpg",
      bio: "20+ years enterprise GRC advisor, certified ISO 27001/42001 auditor, and AI Governance Practice Lead."
    },
    whatYouWillLearn: [
      "Understand ISO/IEC 42001 structure, principles, and relationship with ISO 27001 & NIST AI RMF",
      "Draft comprehensive AI Policies, Acceptable Use Guidelines, and define governance roles (Clause 5)",
      "Conduct systematic AI Risk Assessments & AI System Impact Assessments (Clause 6 & Annex B)",
      "Implement all 38 Annex A controls across data quality, transparency, model lifecycle, and third-party AI",
      "Establish internal audit mechanisms, management reviews, and continuous improvement metrics (Clause 9 & 10)",
      "Download ready-to-use policy templates, risk register spreadsheets, and audit checklists"
    ],
    prerequisites: [
      "Basic understanding of software lifecycle or IT compliance",
      "No programming or data science background required"
    ],
    targetAudience: [
      "GRC Managers, Information Security Officers (CISOs), and Compliance Directors",
      "AI Engineers, Product Managers, and Solution Architects deploying LLMs",
      "Management Consultants and Internal Auditors preparing for ISO 42001 accreditation"
    ],
    lessons: [
      {
        id: "iso-42001-mod-1",
        orderIndex: 1,
        title: "Available Lesson: ISMS to AIMS — ISO 27001 & ISO 42001 Architecture",
        duration: "22 mins",
        description: "Available overview of Annex SL management system structure, business justification, and how AIMS extends ISO 27001.",
        videoUrl: "https://www.youtube.com/embed/6VoDnaqEzgM",
        isFreePreview: true,
        resources: [
          { title: "ISO 42001 Executive Summary Slide Deck", url: "/company-profile" }
        ]
      },
      {
        id: "iso-42001-mod-2",
        orderIndex: 2,
        title: "Context of the Organization & Defining AI Scope (Clause 4)",
        duration: "35 mins",
        description: "How to identify internal and external stakeholders, legal obligations, and draw strict boundaries for your AI Management System.",
        videoUrl: "https://www.youtube.com/embed/Q9BNxhOoznU",
        isFreePreview: false
      },
      {
        id: "iso-42001-mod-3",
        orderIndex: 3,
        title: "Leadership, Policy & AI Governance Roles (Clause 5)",
        duration: "40 mins",
        description: "Drafting the Corporate AI Policy, establishing the AI Governance Committee, and allocating accountability across engineering and legal.",
        videoUrl: "https://www.youtube.com/embed/Q9BNxhOoznU",
        isFreePreview: false
      },
      {
        id: "iso-42001-mod-4",
        orderIndex: 4,
        title: "Systematic AI Risk & Impact Assessment (Clause 6)",
        duration: "50 mins",
        description: "Practical methodology for assessing algorithmic bias, hallucination risks, data leakage, and third-party API dependencies.",
        videoUrl: "https://www.youtube.com/embed/aircAruvnKk",
        isFreePreview: false
      },
      {
        id: "iso-42001-mod-5",
        orderIndex: 5,
        title: "Implementing Annex A Controls: Data, Models & Lifecycle",
        duration: "45 mins",
        description: "Deep dive into Annex A controls: data lineage, training data acquisition, model verification, testing, and documentation.",
        videoUrl: "https://www.youtube.com/embed/aircAruvnKk",
        isFreePreview: false
      },
      {
        id: "iso-42001-mod-6",
        orderIndex: 6,
        title: "Operational Controls & Production Monitoring (Clause 8)",
        duration: "48 mins",
        description: "Real-time guardrails, telemetry, drift detection, and human-in-the-loop intervention protocols for deployed AI systems.",
        videoUrl: "https://www.youtube.com/embed/FMMWSLIcaME",
        isFreePreview: false
      },
      {
        id: "iso-42001-mod-7",
        orderIndex: 7,
        title: "Internal Audits, Metrics & Management Review (Clause 9)",
        duration: "38 mins",
        description: "Setting up Key Performance Indicators (KPIs), conducting mock internal audits, and running executive management reviews.",
        videoUrl: "https://www.youtube.com/embed/6VoDnaqEzgM",
        isFreePreview: false
      },
      {
        id: "iso-42001-mod-8",
        orderIndex: 8,
        title: "Lead Implementer Certification Blueprint & Final Checklist",
        duration: "42 mins",
        description: "Final walkthrough of the certification body audit process, handling non-conformities, and maintaining continuous accreditation.",
        videoUrl: "https://www.youtube.com/embed/yn6CPQ9RioA",
        isFreePreview: false
      }
    ]
  },
  {
    id: "course-eu-ai-act",
    slug: "eu-ai-act-technical-compliance-risk-assessment",
    title: "EU AI Act Technical Compliance & Risk Assessment",
    subtitle: "Complete Practitioner Guide to Legal, Risk, and Technical Mandates",
    summary: "Everything engineering, compliance, and product teams need to comply with the European Union AI Act. Covers risk tiers, Article 50 watermarking, high-risk technical documentation, and FRIA.",
    description: "The European Union AI Act is the world's most aggressive and comprehensive regulatory framework for artificial intelligence. Penalties reach up to €35M or 7% of global turnover. This course provides direct, actionable blueprints to classify your systems, satisfy Article 50 transparency, and prepare High-Risk AI conformity assessments.",
    category: "AI Governance",
    level: "All Levels" as "Practitioner",
    pricingTier: "Vital Flagship",
    priceInr: 5999,
    originalPriceInr: 15999,
    durationHours: "7.0 Hours",
    totalLessons: 9,
    thumbnailUrl: "/images/rkmidigilabs-logo.jpg",
    featured: true,
    instructor: {
      name: "Rajesh K. M.",
      role: "Principal AIGP & Enterprise GRC Practice Lead",
      avatar: "/images/rkmidigilabs-logo.jpg",
      bio: "20+ years enterprise GRC advisor, certified ISO 27001/42001 auditor, and AI Governance Practice Lead."
    },
    whatYouWillLearn: [
      "Categorize AI systems accurately across Unacceptable Risk, High Risk, Specific Transparency Risk, and Minimal Risk",
      "Comply with Article 50 synthetic content labeling, watermarking, and AI-generated disclosure rules",
      "Prepare Annex IV Technical Documentation and Automated Logging architectures (Article 11 & 12)",
      "Conduct Fundamental Rights Impact Assessments (FRIA) for banking, healthcare, and enterprise software",
      "Establish Post-Market Monitoring systems and reporting protocols for serious AI incidents (Article 72)",
      "Avoid multi-million euro penalties and navigate the European AI Office enforcement structure"
    ],
    prerequisites: [
      "General familiarity with AI, LLMs, or digital software products",
      "Applicable for both EU-based companies and global companies selling into the EU market"
    ],
    targetAudience: [
      "Product Managers, CTOs, and Engineering Leads building AI products for global deployment",
      "Corporate Legal Counsel, Data Protection Officers (DPOs), and Privacy Professionals",
      "GRC specialists and Enterprise Risk Auditors"
    ],
    lessons: [
      {
        id: "eu-ai-act-mod-1",
        orderIndex: 1,
        title: "Available Lesson: Understanding AI Model Internals & Audit Scope",
        duration: "25 mins",
        description: "Available foundational briefing connecting neural network architecture to extraterritorial EU AI Act obligations and risk tiers.",
        videoUrl: "https://www.youtube.com/embed/aircAruvnKk",
        isFreePreview: true
      },
      {
        id: "eu-ai-act-mod-2",
        orderIndex: 2,
        title: "Article 50: Synthetic Content, Watermarking & Disclosures",
        duration: "35 mins",
        description: "Technical standards for machine-readable watermarking, deepfake labeling, and automated user notification requirements.",
        videoUrl: "https://www.youtube.com/embed/WL6ADemWSUM",
        isFreePreview: false
      },
      {
        id: "eu-ai-act-mod-3",
        orderIndex: 3,
        title: "High-Risk AI Systems: Annex III Classification Criteria",
        duration: "45 mins",
        description: "Deep dive into employment, critical infrastructure, credit scoring, biometric identification, and essential public services.",
        videoUrl: "https://www.youtube.com/embed/6VoDnaqEzgM",
        isFreePreview: false
      },
      {
        id: "eu-ai-act-mod-4",
        orderIndex: 4,
        title: "Technical Documentation & System Logging (Article 11 & 12)",
        duration: "40 mins",
        description: "Architectural blueprints for tamper-proof logging, telemetry retention, and technical dossiers required before market launch.",
        videoUrl: "https://www.youtube.com/embed/aFfeYlz90vw",
        isFreePreview: false
      },
      {
        id: "eu-ai-act-mod-5",
        orderIndex: 5,
        title: "Data Governance & Training Data Quality Mandates (Article 10)",
        duration: "45 mins",
        description: "Addressing bias mitigation, statistical representativeness, data provenance, and copyright protections for training corpora.",
        videoUrl: "https://www.youtube.com/embed/aircAruvnKk",
        isFreePreview: false
      },
      {
        id: "eu-ai-act-mod-6",
        orderIndex: 6,
        title: "Human Oversight, Cybersecurity & Robustness (Article 14 & 15)",
        duration: "50 mins",
        description: "Implementing human-on-the-loop and human-in-the-loop controls, stop buttons, adversarial robustness, and red-teaming.",
        videoUrl: "https://www.youtube.com/embed/ug8W0sFiVJo",
        isFreePreview: false
      },
      {
        id: "eu-ai-act-mod-7",
        orderIndex: 7,
        title: "Fundamental Rights Impact Assessments (FRIA) in Practice",
        duration: "42 mins",
        description: "Step-by-step methodology for executing and documenting a FRIA before placing high-risk AI in production.",
        videoUrl: "https://www.youtube.com/embed/Q9BNxhOoznU",
        isFreePreview: false
      },
      {
        id: "eu-ai-act-mod-8",
        orderIndex: 8,
        title: "Conformity Assessment Procedures & CE Marking",
        duration: "40 mins",
        description: "Internal control vs. notified body conformity assessment paths, declaration of conformity, and EU database registration.",
        videoUrl: "https://www.youtube.com/embed/6VoDnaqEzgM",
        isFreePreview: false
      },
      {
        id: "eu-ai-act-mod-9",
        orderIndex: 9,
        title: "Enterprise Action Plan & Audit Trail Setup",
        duration: "35 mins",
        description: "Building an enterprise compliance matrix, allocating budget, training teams, and continuous post-market surveillance.",
        videoUrl: "https://www.youtube.com/embed/FMMWSLIcaME",
        isFreePreview: false
      }
    ]
  },
  {
    id: "course-nist-ai-rmf",
    slug: "nist-ai-rmf-generative-ai-governance",
    title: "NIST AI RMF 1.0 & Generative AI Governance in Practice",
    subtitle: "Operationalize GOVERN, MAP, MEASURE, and MANAGE for Foundation Models",
    summary: "Practical implementation of the National Institute of Standards and Technology AI Risk Management Framework, with specialized guidance for Generative AI and LLMs.",
    description: "The NIST AI RMF is the most widely adopted enterprise risk framework in North America and globally. This course shows you how to translate the four core functions into engineering workflows, conduct red-teaming for hallucinations and prompt injections, and generate board-level risk dashboards.",
    category: "Risk Frameworks",
    level: "Practitioner",
    pricingTier: "Core Practitioner",
    priceInr: 799,
    originalPriceInr: 3999,
    durationHours: "5.5 Hours",
    totalLessons: 7,
    thumbnailUrl: "/images/rkmidigilabs-logo.jpg",
    featured: false,
    instructor: {
      name: "Rajesh K. M.",
      role: "Principal AIGP & Enterprise GRC Practice Lead",
      avatar: "/images/rkmidigilabs-logo.jpg",
      bio: "20+ years enterprise GRC advisor, certified ISO 27001/42001 auditor, and AI Governance Practice Lead."
    },
    whatYouWillLearn: [
      "Master the NIST AI RMF 1.0 architecture and the Generative AI Profile (NIST AI 600-1)",
      "Establish the GOVERN function: policies, organizational structures, and accountability",
      "Execute the MAP function: contextualizing AI risks and profiling third-party foundation models",
      "Implement the MEASURE function: testing LLMs for toxicity, hallucination rate, and prompt injection",
      "Operationalize the MANAGE function: incident response, continuous monitoring, and fail-safes",
      "Build executive board reports mapping AI risks to business outcomes"
    ],
    prerequisites: [
      "Basic understanding of enterprise IT risk management or cybersecurity",
      "No specialized coding skills required"
    ],
    targetAudience: [
      "Risk Managers, AI Security Engineers, and Enterprise Architects",
      "Cybersecurity Professionals expanding into AI Safety and Red-Teaming",
      "Corporate Leadership managing AI adoption and vendor risk"
    ],
    lessons: [
      {
        id: "nist-rmf-mod-1",
        orderIndex: 1,
        title: "Available Lesson: Zero Trust & Risk Management Core Architecture",
        duration: "20 mins",
        description: "Available introduction to Trustworthy AI & Zero Trust risk loops spanning GOVERN, MAP, MEASURE, and MANAGE.",
        videoUrl: "https://www.youtube.com/embed/yn6CPQ9RioA",
        isFreePreview: true
      },
      {
        id: "nist-rmf-mod-2",
        orderIndex: 2,
        title: "The GOVERN Function: Policy, Culture & Accountability",
        duration: "35 mins",
        description: "Defining enterprise risk tolerance, establishing cross-functional AI review boards, and legal compliance alignment.",
        videoUrl: "https://www.youtube.com/embed/6VoDnaqEzgM",
        isFreePreview: false
      },
      {
        id: "nist-rmf-mod-3",
        orderIndex: 3,
        title: "The MAP Function: Contextualizing Risks & Model Profiling",
        duration: "42 mins",
        description: "Mapping supply chain dependencies, third-party LLM APIs, fine-tuning datasets, and end-user exposure risks.",
        videoUrl: "https://www.youtube.com/embed/Q9BNxhOoznU",
        isFreePreview: false
      },
      {
        id: "nist-rmf-mod-4",
        orderIndex: 4,
        title: "The MEASURE Function: Evaluating LLMs & Red-Teaming",
        duration: "50 mins",
        description: "Quantitative metrics for measuring accuracy, hallucination rates, bias, and automated red-teaming methodologies.",
        videoUrl: "https://www.youtube.com/embed/aircAruvnKk",
        isFreePreview: false
      },
      {
        id: "nist-rmf-mod-5",
        orderIndex: 5,
        title: "The MANAGE Function: Incident Response & Safeguards",
        duration: "40 mins",
        description: "Setting up automated circuit breakers, human override protocols, and continuous production monitoring.",
        videoUrl: "https://www.youtube.com/embed/FMMWSLIcaME",
        isFreePreview: false
      },
      {
        id: "nist-rmf-mod-6",
        orderIndex: 6,
        title: "NIST Generative AI Profile (AI 600-1) in Practice",
        duration: "45 mins",
        description: "Specialized controls for copyright infringement, confidential data leakage, prompt injection, and synthetic media.",
        videoUrl: "https://www.youtube.com/embed/WL6ADemWSUM",
        isFreePreview: false
      },
      {
        id: "nist-rmf-mod-7",
        orderIndex: 7,
        title: "Executive Board Reporting & Audit Readiness",
        duration: "38 mins",
        description: "Packaging your NIST AI RMF assessment into executive dashboards, investor reports, and enterprise client audit dossiers.",
        videoUrl: "https://www.youtube.com/embed/7jUcTG1eeTM",
        isFreePreview: false
      }
    ]
  },
  {
    id: "course-enterprise-soc-vapt",
    slug: "enterprise-soc-vapt-threat-hunting-flagship",
    title: "Enterprise SOC Operations, VAPT & Threat Hunting Flagship",
    subtitle: "Vital High-Impact Program for CISO Teams, SOC Leads & Red-Team Practitioners",
    summary: "Complete enterprise cybersecurity execution program covering ransomware forensics, Zero Trust defense, SIEM correlation rules, VAPT reporting, and live incident containment.",
    description: "Built as one of RKMIDIGILABS' highest-impact vital enterprise programs. Combines real-world threat intel analysis with production SOC triage workflows, storage anomaly detection, and executive crisis response.",
    category: "Cybersecurity Flagship",
    level: "Lead / Executive",
    pricingTier: "Vital Flagship",
    priceInr: 4999,
    originalPriceInr: 14999,
    durationHours: "11.0 Hours",
    totalLessons: 6,
    thumbnailUrl: "/images/rkmidigilabs-logo.jpg",
    featured: true,
    instructor: {
      name: "Rajesh K. M.",
      role: "Principal AIGP & Enterprise GRC Practice Lead",
      avatar: "/images/rkmidigilabs-logo.jpg",
      bio: "20+ years enterprise GRC advisor, certified ISO 27001/42001 auditor, and AI Governance Practice Lead."
    },
    whatYouWillLearn: [
      "Detect pre-encryption ransomware and BYOVD endpoint tampering via storage & SIEM telemetry",
      "Execute structured network & application VAPT aligned with OWASP ASVS and ISO 27001",
      "Defend corporate tenants against AiTM cookie theft, OAuth hijack & stealth cloud cryptojacking",
      "Design executive incident response playbooks with regulatory breach timelines",
      "Build board-ready risk scorecards linking threat telemetry to business impact"
    ],
    prerequisites: [
      "Familiarity with networking, Linux/Windows environments, or security operations",
      "Ideal for SOC analysts, VAPT engineers, IT managers & aspiring CISOs"
    ],
    targetAudience: [
      "SOC Level-2/3 Analysts, Penetration Testers & Blue-Team Leads",
      "CISOs, Heads of IT Security, and Cloud Architects",
      "GRC Consultants overseeing technical audit remediation"
    ],
    lessons: [
      {
        id: "soc-vapt-mod-1",
        orderIndex: 1,
        title: "Available Lesson: Hands-On Cybersecurity & Threat Surface Overview",
        duration: "38 mins",
        description: "Available walkthrough of blue-team defense architecture, credential exposure vectors, and SIEM triage fundamentals.",
        videoUrl: "https://www.youtube.com/embed/ug8W0sFiVJo",
        isFreePreview: true
      },
      {
        id: "soc-vapt-mod-2",
        orderIndex: 2,
        title: "Ransomware Extortion Anatomy & Lateral Staging",
        duration: "45 mins",
        description: "Inspecting attacker dwell time, shadow copy deletion patterns, and exfiltration over cloud APIs.",
        videoUrl: "https://www.youtube.com/embed/lIsWpCMBxHQ",
        isFreePreview: false
      },
      {
        id: "soc-vapt-mod-3",
        orderIndex: 3,
        title: "Storage-Layer Anomaly & Pre-Encryption Detection",
        duration: "50 mins",
        description: "Surfacing high-entropy write surges and bypassing muted endpoint controls via storage I/O correlation.",
        videoUrl: "https://www.youtube.com/embed/7jUcTG1eeTM",
        isFreePreview: false
      },
      {
        id: "soc-vapt-mod-4",
        orderIndex: 4,
        title: "Zero Trust Segmentation & AiTM Session Protection",
        duration: "55 mins",
        description: "Closing lateral movement corridors with token binding, FIDO2 conditional access, and micro-segmentation.",
        videoUrl: "https://www.youtube.com/embed/yn6CPQ9RioA",
        isFreePreview: false
      },
      {
        id: "soc-vapt-mod-5",
        orderIndex: 5,
        title: "AI-Automated Reconnaissance & Dark Web Defense",
        duration: "48 mins",
        description: "Defending executives and infrastructure against automated spear-phishing and polymorphic RaaS tooling.",
        videoUrl: "https://www.youtube.com/embed/WL6ADemWSUM",
        isFreePreview: false
      },
      {
        id: "soc-vapt-mod-6",
        orderIndex: 6,
        title: "Identity Espionage, Cloud IAM Drift & Executive Scorecard",
        duration: "42 mins",
        description: "Controlling SaaS OAuth sprawl and shadow AI risks under unified board governance.",
        videoUrl: "https://www.youtube.com/embed/FMMWSLIcaME",
        isFreePreview: false
      }
    ]
  },
  {
    id: "course-infosec-awareness",
    slug: "information-security-foundations-cyber-hygiene",
    title: "Information Security Foundations & Cyber Hygiene Basics",
    subtitle: "Accessible Starter Track for Teams, Students & Business Professionals",
    summary: "Clear, practical everyday cybersecurity essentials covering ISO 27001 core principles, password and MFA hygiene, backend safety, and phishing awareness. Contact +91 8421801742 for fees.",
    description: "Designed as an accessible starter track so individuals, college cohorts, and business staff can immediately build clean security awareness before stepping up to practitioner tracks or vital masterclasses. Contact +91 8421801742 for enrollment and fee assistance.",
    category: "Cyber Hygiene",
    level: "Beginner",
    pricingTier: "Starter Track",
    priceInr: 299,
    originalPriceInr: 1499,
    durationHours: "3.0 Hours",
    totalLessons: 3,
    thumbnailUrl: "/images/rkmidigilabs-logo.jpg",
    featured: false,
    instructor: {
      name: "Rajesh K. M.",
      role: "Principal AIGP & Enterprise GRC Practice Lead",
      avatar: "/images/rkmidigilabs-logo.jpg",
      bio: "20+ years enterprise GRC advisor, certified ISO 27001/42001 auditor, and AI Governance Practice Lead."
    },
    whatYouWillLearn: [
      "Master core Information Security principles (Confidentiality, Integrity & Availability)",
      "Spot everyday social engineering, credential phishing & MFA fatigue traps",
      "Understand foundational ISO 27001 hygiene and web/API password safety"
    ],
    prerequisites: [
      "Zero prior technical or security background required"
    ],
    targetAudience: [
      "Corporate Employees, Operations Staff, and Non-Technical Managers",
      "Students & Career Switchers starting their cybersecurity journey"
    ],
    lessons: [
      {
        id: "basics-mod-1",
        orderIndex: 1,
        title: "Available Lesson: Information Security & Data Protection Intro",
        duration: "14 mins",
        description: "Available foundational lesson covering enterprise data protection and core security habits.",
        videoUrl: "https://www.youtube.com/embed/Q9BNxhOoznU",
        isFreePreview: true
      },
      {
        id: "basics-mod-2",
        orderIndex: 2,
        title: "What is ISO 27001 & How Security Controls Work",
        duration: "8 mins",
        description: "Concise walkthrough of organizational risk controls and everyday compliance duties.",
        videoUrl: "https://www.youtube.com/embed/6VoDnaqEzgM",
        isFreePreview: false
      },
      {
        id: "basics-mod-3",
        orderIndex: 3,
        title: "Application & Credential Safety for Modern Teams",
        duration: "32 mins",
        description: "Understanding backend security hygiene, authentication risks, and safe session habits.",
        videoUrl: "https://www.youtube.com/embed/aFfeYlz90vw",
        isFreePreview: false
      }
    ]
  }
];
