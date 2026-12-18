export interface RajeshAction {
  label: string;
  type: 'scroll' | 'modal' | 'link' | 'whatsapp' | 'quiz_answer' | 'start_quiz';
  target?: string;
  value?: string;
  service?: string;
}

export type IndianVoiceVersionId =
  | 'exec-mumbai'
  | 'advisor-bengaluru'
  | 'mentor-delhi'
  | 'soc-hyderabad'
  | 'auditor-pune';

export interface IndianVoiceVersion {
  id: IndianVoiceVersionId;
  label: string;
  cityTag: string;
  styleDesc: string;
  lang: string;
  rate: number;
  pitch: number;
  voiceSlotOffset: number;
  sampleLine: string;
}

export const INDIAN_VOICE_VERSIONS: IndianVoiceVersion[] = [
  {
    id: 'exec-mumbai',
    label: 'Warm Executive (Mumbai)',
    cityTag: 'Mumbai • Principal Style',
    styleDesc: 'Warm, assured Indian business English',
    lang: 'en-IN',
    rate: 0.98,
    pitch: 0.94,
    voiceSlotOffset: 0,
    sampleLine:
      'Namaste! Welcome to RKMIDIGILABS. I am Rajesh, ready to help you simplify ISO 27001, ISO 42001, and Cybersecurity for your business.',
  },
  {
    id: 'advisor-bengaluru',
    label: 'Calm Tech Advisor (Bengaluru)',
    cityTag: 'Bengaluru • Architecture Clarity',
    styleDesc: 'Measured, crisp consultative cadence',
    lang: 'en-IN',
    rate: 0.91,
    pitch: 1.0,
    voiceSlotOffset: 1,
    sampleLine:
      'Good day from Bengaluru! Let us walk through your cloud security, SOC 2 controls, and AI Governance roadmap step by step.',
  },
  {
    id: 'mentor-delhi',
    label: 'Energetic Coach (Delhi NCR)',
    cityTag: 'Delhi NCR • Academy Mentor',
    styleDesc: 'Upbeat, motivating training delivery',
    lang: 'en-IN',
    rate: 1.07,
    pitch: 1.08,
    voiceSlotOffset: 2,
    sampleLine:
      'Hello there! Whether you are preparing for IAPP AIGP or upskilling your SecOps squad on SIEM and ethical hacking, we have a clear cohort for you.',
  },
  {
    id: 'soc-hyderabad',
    label: 'Tactical SOC Lead (Hyderabad)',
    cityTag: 'Hyderabad • Cyber Command',
    styleDesc: 'Focused, brisk threat-defense briefing',
    lang: 'en-IN',
    rate: 1.02,
    pitch: 0.85,
    voiceSlotOffset: 3,
    sampleLine:
      'Telemetry online from our Hyderabad Cyber Lab! Let us check stealth cryptojacking, AiTM reverse proxies, and kernel eBPF defense readiness right now.',
  },
  {
    id: 'auditor-pune',
    label: 'Methodical GRC Auditor (Pune)',
    cityTag: 'Pune • Compliance Precision',
    styleDesc: 'Steady, authoritative audit articulation',
    lang: 'en-IN',
    rate: 0.94,
    pitch: 0.91,
    voiceSlotOffset: 4,
    sampleLine:
      'Greetings from Pune! Every audit finding at RKMIDIGILABS maps cleanly to verifiable evidence across ISO 42001, EU AI Act, and enterprise GRC.',
  },
];

export function pickIndianEnglishVoice(
  voices: SpeechSynthesisVoice[],
  version: IndianVoiceVersion
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;
  const enInVoices = voices.filter(
    (v) => /en[-_]IN/i.test(v.lang) || /\bindia\b|prabhat|neerja|ravi|heera|aditi|raveena|kajal/i.test(v.name)
  );
  if (enInVoices.length > 0) {
    return enInVoices[version.voiceSlotOffset % enInVoices.length];
  }
  const hindiVoices = voices.filter((v) => /hi[-_]IN/i.test(v.lang));
  if (hindiVoices.length > 0) {
    return hindiVoices[version.voiceSlotOffset % hindiVoices.length];
  }
  const enAll = voices.filter((v) => /^en/i.test(v.lang));
  return enAll.length > 0 ? enAll[version.voiceSlotOffset % enAll.length] : voices[0];
}

export interface RajeshResponse {
  text: string;
  speakText?: string;
  speakVariants?: Partial<Record<IndianVoiceVersionId, string>>;
  mood: 'greeting' | 'speaking' | 'happy' | 'thinking';
  actions?: RajeshAction[];
  providerLabel?: string;
}

interface QuizQuestion {
  id: string;
  domain: string;
  prompt: string;
  gapHint: string;
}

export const GRC_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'mfa',
    domain: 'Identity & AiTM Defense',
    prompt: '1/5 — Identity Security: Are your privileged & admin accounts protected with phishing-resistant FIDO2/WebAuthn hardware keys (beyond SMS/TOTP)?',
    gapHint: 'Upgrade legacy OTP MFA to FIDO2 WebAuthn to block 92% of AiTM reverse-proxy hijacks.',
  },
  {
    id: 'cloud',
    domain: 'Cloud & Cryptojacking Telemetry',
    prompt: '2/5 — Cloud Runtime: Do you monitor container workloads with kernel-level eBPF sensors and block outbound crypto-mining Stratum egress (ports 3333/4444)?',
    gapHint: 'Deploy eBPF runtime rules & strict egress firewalls against stealth 62%–68% CPU miners (+398% surge).',
  },
  {
    id: 'iso27001',
    domain: 'ISO 27001 & SOC 2 Controls',
    prompt: '3/5 — Enterprise GRC: Do you maintain a mapped control register (ISO 27001 Annex A / SOC 2 CC1–CC9) with automated evidence collection?',
    gapHint: 'Establish a unified ISO 27001 / SOC 2 control register to pass enterprise vendor audits faster.',
  },
  {
    id: 'ai_gov',
    domain: 'AI Governance & ISO 42001',
    prompt: '4/5 — AI Governance: Do your GenAI / LLM workflows enforce Shadow AI policies, Annex III risk classification, and ISO 42001 human oversight?',
    gapHint: 'Implement ISO/IEC 42001 AIMS controls, FRIA evaluations, and approved enterprise LLM guardrails.',
  },
  {
    id: 'training',
    domain: 'Security Awareness & Incident Drills',
    prompt: '5/5 — Workforce & IR: Have your teams completed recent tabletop Incident Response drills and anti-deepfake verification training?',
    gapHint: 'Schedule Security Awareness Training, out-of-band oral verification, and IR/SIEM tabletop drills.',
  },
];

export class RajeshConversationEngine {
  private quizActive = false;
  private quizIndex = 0;
  private quizScore = 0;
  private missedDomains: string[] = [];

  public isQuizActive(): boolean {
    return this.quizActive;
  }

  public startQuestionnaire(): RajeshResponse {
    this.quizActive = true;
    this.quizIndex = 0;
    this.quizScore = 0;
    this.missedDomains = [];

    return {
      text: `Let's run a rapid 5-question Cybersecurity & GRC Readiness Check! Answer Yes, Partial, or No for each item.\n\n${GRC_QUIZ_QUESTIONS[0].prompt}`,
      speakText: `Let us start your 5-question Cybersecurity and GRC readiness check. Question 1: Are your privileged accounts protected with FIDO2 hardware keys?`,
      speakVariants: {
        'exec-mumbai': 'Chaliye, let us do a quick 5-question GRC check together. First question: do your admin logins use FIDO2 hardware keys beyond SMS OTP?',
        'advisor-bengaluru': 'Starting our 5-point architecture check. Item 1: are privileged accounts secured via phishing-resistant FIDO2 WebAuthn?',
        'mentor-delhi': 'Awesome! Let us dive into your 5-question Cyber GRC check! Question one: have you switched admin accounts to FIDO2 hardware keys yet?',
        'soc-hyderabad': 'Initiating 5-point exposure scan. Checkpoint 1: confirm whether FIDO2 hardware binding protects your root and SSO logins.',
        'auditor-pune': 'Commencing 5-control GRC verification. Control 1: kindly confirm FIDO2 WebAuthn enforcement across privileged accounts.',
      },
      mood: 'greeting',
      actions: [
        { label: 'Yes (Implemented)', type: 'quiz_answer', value: 'yes' },
        { label: 'Partial / In Progress', type: 'quiz_answer', value: 'partial' },
        { label: 'No / Not Sure', type: 'quiz_answer', value: 'no' },
      ],
    };
  }

  public answerQuestionnaire(rawAnswer: string): RajeshResponse {
    const q = GRC_QUIZ_QUESTIONS[this.quizIndex];
    const norm = rawAnswer.trim().toLowerCase();

    if (norm.includes('yes') || norm === 'y') {
      this.quizScore += 20;
    } else if (norm.includes('partial') || norm.includes('some')) {
      this.quizScore += 10;
      this.missedDomains.push(q.gapHint);
    } else {
      this.missedDomains.push(q.gapHint);
    }

    this.quizIndex += 1;

    if (this.quizIndex < GRC_QUIZ_QUESTIONS.length) {
      const next = GRC_QUIZ_QUESTIONS[this.quizIndex];
      return {
        text: `Recorded for ${q.domain}.\n\n${next.prompt}`,
        speakText: `Noted for ${q.domain}. Moving to ${next.domain}.`,
        speakVariants: {
          'exec-mumbai': `Got it, noted for ${q.domain}. Next up, let us check ${next.domain}.`,
          'advisor-bengaluru': `Recorded cleanly. Let us examine ${next.domain} next.`,
          'mentor-delhi': `Lovely, noted! Let us check question ${this.quizIndex + 1} on ${next.domain}.`,
          'soc-hyderabad': `Logged ${q.domain}. Advancing scan to ${next.domain}.`,
          'auditor-pune': `Evidence status recorded for ${q.domain}. Proceeding to ${next.domain}.`,
        },
        mood: 'speaking',
        actions: [
          { label: 'Yes (Implemented)', type: 'quiz_answer', value: 'yes' },
          { label: 'Partial / In Progress', type: 'quiz_answer', value: 'partial' },
          { label: 'No / Not Sure', type: 'quiz_answer', value: 'no' },
        ],
      };
    }

    this.quizActive = false;
    const score = this.quizScore;
    const tier = score >= 80 ? 'AUDIT-READY' : score >= 50 ? 'MODERATE EXPOSURE' : 'HIGH PRIORITY';

    try {
      sessionStorage.setItem(
        'rkmidigi_challenge_score',
        JSON.stringify({ score, tier, missed: this.missedDomains })
      );
    } catch (_) {}

    if (typeof (window as any).rkmiTrack === 'function') {
      (window as any).rkmiTrack('qualified_action', `RAJESH AI Quiz: ${score}% (${tier})`);
    }

    const gapSummary =
      this.missedDomains.length > 0
        ? `\n\nPriority Remediation Focus:\n• ${this.missedDomains.slice(0, 3).join('\n• ')}`
        : '\n\nYour core controls look strong! Ready for independent ISO 27001 / ISO 42001 / SOC 2 validation.';

    return {
      text: `Readiness Assessment Complete: **${score}% (${tier})**${gapSummary}\n\nWould you like Rajesh Kishinchand Bhagia to walk through a tailored remediation plan?`,
      speakText: `Your Cybersecurity and GRC readiness score is ${score} percent, rated ${tier}. Let us schedule a consultation to review your next steps.`,
      speakVariants: {
        'exec-mumbai': `All done! Your readiness score stands at ${score} percent, classified as ${tier}. Shall we block a quick slot with Rajesh Kishinchand Bhagia to close these gaps?`,
        'advisor-bengaluru': `Your diagnostic is complete at ${score} percent readiness, rated ${tier}. You can book a 1-on-1 architecture review right below.`,
        'mentor-delhi': `Brilliant effort! You scored ${score} percent, rated ${tier}. Let us turn this baseline into full audit readiness together!`,
        'soc-hyderabad': `Scan complete: ${score} percent posture, status ${tier}. Priority gaps are ready for immediate remediation on your consultation call.`,
        'auditor-pune': `Your preliminary GRC score is ${score} percent, rated ${tier}. Download your scope or book an audit walkthrough with Rajesh directly.`,
      },
      mood: 'happy',
      actions: [
        { label: 'Book a Consultation →', type: 'scroll', target: '#book-meeting' },
        {
          label: 'Get Free Cyber Risk Assessment',
          type: 'modal',
          service: 'Free Cyber Risk Assessment & GRC Audit',
        },
        {
          label: 'WhatsApp Score to Rajesh',
          type: 'whatsapp',
          value: `Hi Rajesh Kishinchand Bhagia, I completed the RAJESH AI GRC Readiness Check.\nScore: ${score}% (${tier})\nPlease help with a tailored assessment.`,
        },
      ],
    };
  }

  public async respond(
    userText: string,
    history: Array<{ role: 'user' | 'assistant'; content: string }>
  ): Promise<RajeshResponse> {
    const clean = userText.trim();
    const low = clean.toLowerCase();

    if (this.quizActive && /^(yes|no|partial|y|n|in progress|not sure)/i.test(low)) {
      return this.answerQuestionnaire(low);
    }

    if (low.includes('questionnaire') || low.includes('assess me') || low.includes('start quiz')) {
      return this.startQuestionnaire();
    }

    // Try Vercel serverless /api/rajesh-ai first (if LLM key is configured on Vercel)
    try {
      const res = await fetch('/api/rajesh-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean, history }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.reply && !data.fallback) {
          return {
            text: data.reply,
            speakText: data.reply,
            mood: 'speaking',
            providerLabel: data.provider === 'gemini' ? 'Gemini AI' : 'AI Companion',
            actions: this.inferActions(low),
          };
        }
      }
    } catch (_) {
      // Fall back seamlessly to ₹0 RKMIDIGILABS domain engine
    }

    return this.domainFallbackReply(low);
  }

  private inferActions(low: string): RajeshAction[] {
    if (low.includes('book') || low.includes('meeting') || low.includes('consult') || low.includes('call')) {
      return [
        { label: 'Jump to Booking Calendar →', type: 'scroll', target: '#book-meeting' },
        { label: 'WhatsApp +91 9371650121', type: 'whatsapp', value: 'Hi Rajesh, I would like to book a Cybersecurity / GRC consultation.' },
      ];
    }
    if (low.includes('train') || low.includes('aigp') || low.includes('course') || low.includes('cert')) {
      return [
        { label: 'Explore Courses & Academy →', type: 'link', target: '/courses' },
        { label: 'Corporate Training RFP', type: 'link', target: '/corporate-training' },
      ];
    }
    if (low.includes('ai') || low.includes('42001') || low.includes('eu') || low.includes('nist')) {
      return [
        { label: 'ISO 42001 & EU AI Act Frameworks →', type: 'link', target: '/frameworks' },
        { label: 'Book AI Governance Consult', type: 'scroll', target: '#book-meeting' },
      ];
    }
    return [
      { label: 'Run 5-Q GRC Questionnaire', type: 'start_quiz' },
      { label: 'Book Consultation →', type: 'scroll', target: '#book-meeting' },
    ];
  }

  private domainFallbackReply(low: string): RajeshResponse {
    // 1. Booking & Contact Intent
    if (low.includes('book') || low.includes('schedule') || low.includes('meeting') || low.includes('consult') || low.includes('price') || low.includes('cost')) {
      return {
        text: `You can book a direct 30–45 minute consultation with Principal Lead **Rajesh Kishinchand Bhagia** (10:00 AM – 7:00 PM IST, EST overlap supported), or reach out via WhatsApp (+91 9371650121) and email (rkmvedant@gmail.com).`,
        speakText: `You can book a consultation directly with Rajesh Kishinchand Bhagia between 10 AM and 7 PM Indian Standard Time, or connect on WhatsApp.`,
        speakVariants: {
          'exec-mumbai': 'Certainly! You can book a 30 to 45 minute consultation directly with Rajesh Kishinchand Bhagia between 10 AM and 7 PM IST, or ping him straight on WhatsApp.',
          'advisor-bengaluru': 'Right below on this page, you can select your preferred IST or EST time slot with Rajesh Kishinchand Bhagia and receive a confirmation receipt with your Mail ID.',
          'mentor-delhi': 'Super simple! Scroll right down to the calendar, pick a convenient IST or EST window between 10 AM and 7 PM, and lock your session with Rajesh.',
          'soc-hyderabad': 'Scheduling channel is open from 10:00 hours to 19:00 hours IST with full EST conversion. Lock your slot on the calendar or message WhatsApp directly.',
          'auditor-pune': 'Please choose an open slot in our 10 AM to 7 PM IST window below. Your booking generates a tracked Submission ID and calendar invite immediately.',
        },
        mood: 'happy',
        actions: [
          { label: 'Select Slot on Calendar →', type: 'scroll', target: '#book-meeting' },
          { label: 'Open Quick Enquiry Form', type: 'modal', service: 'Executive Cybersecurity & GRC Consultation' },
          { label: 'WhatsApp +91 9371650121', type: 'whatsapp', value: 'Hi Rajesh Kishinchand Bhagia, I would like to schedule a consultation.' },
        ],
      };
    }

    // 2. AI Governance & ISO 42001 / EU AI Act / NIST AI RMF
    if (low.includes('ai gov') || low.includes('42001') || low.includes('eu ai') || low.includes('nist') || low.includes('fria') || low.includes('shadow ai')) {
      return {
        text: `For **AI Governance**, RKMIDIGILABS implements **ISO/IEC 42001:2023 (AIMS)**, **EU AI Act Annex III** high-risk classifications & FRIA audits, **Article 50 C2PA** transparency controls, and **NIST AI RMF 1.0** guardrails against prompt injection & Shadow AI leakage.`,
        speakText: `We help enterprises implement ISO 42001, EU AI Act Annex 3 assessments, FRIA audits, and NIST AI Risk Management guardrails.`,
        speakVariants: {
          'exec-mumbai': 'Great focus area! We help Indian and global enterprises turn ISO 42001, EU AI Act Annex 3, and Shadow AI controls into practical, audit-ready systems.',
          'advisor-bengaluru': 'On the AI Governance side, our practice engineers ISO 42001 AIMS controls, NIST AI RMF guardrails, and mandatory EU AI Act FRIA assessments.',
          'mentor-delhi': 'If your teams are deploying GenAI or LLMs, we guide you through ISO 42001, Article 50 C2PA watermarking, and hands-on red-teaming safeguards!',
          'soc-hyderabad': 'AI Governance at RKMIDIGILABS secures model weights, blocks prompt injection and Shadow AI leaks, and satisfies ISO 42001 technical controls.',
          'auditor-pune': 'For ISO 42001 and EU AI Act compliance, we deliver Annex III classifications, documented FRIA reports, and defensible human-oversight evidence.',
        },
        mood: 'speaking',
        actions: [
          { label: 'Compare AI Frameworks →', type: 'link', target: '/frameworks' },
          { label: 'Request AI Audit Assessment', type: 'modal', service: 'AI Governance Consulting (ISO 42001 / EU AI Act)' },
        ],
      };
    }

    // 3. Training & Certifications (AIGP, ServiceNow GRC, SIEM, Corporate)
    if (low.includes('train') || low.includes('course') || low.includes('aigp') || low.includes('cert') || low.includes('servicenow') || low.includes('siem')) {
      return {
        text: `Our **Training Academy** offers role-tailored pathways:\n• **Leadership & Compliance:** IAPP **AIGP Training**, **ISO 42001 Lead Implementer**, and **ServiceNow GRC Training**\n• **Engineering & SecOps:** **SIEM Training**, OWASP LLM Red-Teaming, and **Corporate Cybersecurity Training** cohorts.`,
        speakText: `We offer AIGP training, ISO 42001 Masterclasses, SIEM Training, ServiceNow GRC, and customized corporate cybersecurity workshops.`,
        speakVariants: {
          'exec-mumbai': 'We run executive and engineering training across IAPP AIGP, ISO 42001 Lead Implementer, ServiceNow GRC, and Corporate Cybersecurity cohorts.',
          'advisor-bengaluru': 'Depending on your team role, you can choose between IAPP AIGP certification tracks, SIEM engineering labs, or ServiceNow GRC operational workshops.',
          'mentor-delhi': 'Welcome to the RKMIDIGILABS Academy! From AIGP exam prep to OWASP LLM red-teaming and SIEM drills, let us build your team’s skills fast.',
          'soc-hyderabad': 'Our tactical SecOps tracks cover SIEM detection engineering, ethical hacking labs, cryptojacking containment, and executive security awareness.',
          'auditor-pune': 'Our certification roadmap aligns cleanly with IAPP AIGP, ISO 42001 Lead Auditor credentials, and ServiceNow GRC compliance workflows.',
        },
        mood: 'speaking',
        actions: [
          { label: 'Browse All Courses →', type: 'link', target: '/courses' },
          { label: 'Corporate Team Training', type: 'link', target: '/corporate-training' },
          { label: 'AIGP Certifications', type: 'link', target: '/certifications' },
        ],
      };
    }

    // 4. Cybersecurity, GRC Audits, Cryptojacking, AiTM, VAPT, ISO 27001, SOC 2
    if (low.includes('cyber') || low.includes('grc') || low.includes('27001') || low.includes('soc') || low.includes('crypto') || low.includes('aitm') || low.includes('vapt') || low.includes('audit') || low.includes('telemetry')) {
      return {
        text: `RKMIDIGILABS delivers **ISO 27001 & SOC 2 Consulting**, **Penetration Testing & VAPT**, and active threat defenses against **+398% stealth cloud cryptojacking** (62–68% CPU throttling) and **AiTM MFA proxy hijacking**. Want to run our 5-question readiness diagnostic or test our Telemetry Lab?`,
        speakText: `We deliver ISO 27001, SOC 2, Penetration Testing, and active defense against cloud cryptojacking and AiTM attacks.`,
        speakVariants: {
          'exec-mumbai': 'We handle ISO 27001, SOC 2 Type 2, VAPT, and deep threat defense against stealth cloud cryptojacking and AiTM account takeovers.',
          'advisor-bengaluru': 'In Cybersecurity and GRC, we combine audit readiness with kernel-level eBPF defense and FIDO2 hardware MFA architecture.',
          'mentor-delhi': 'Ready to test your defenses? We cover SOC 2, ISO 27001, penetration testing, and live attack simulations inside our Telemetry Lab!',
          'soc-hyderabad': 'Threat telemetry confirms a 398 percent surge in throttled K8s cryptojacking and 92 percent MFA bypass via AiTM. Try our Virtual Cyber Lab to see active containment.',
          'auditor-pune': 'Our Cyber GRC Audit validates six technical pillars, producing concrete remediation outcomes and mapped ISO 27001 and SOC 2 evidence.',
        },
        mood: 'speaking',
        actions: [
          { label: 'Start 5-Q GRC Questionnaire', type: 'start_quiz' },
          { label: 'Open Telemetry & Cyber Lab →', type: 'link', target: '/telemetry' },
          { label: 'View GRC Audit Report', type: 'link', target: '/grc-audit-report' },
        ],
      };
    }

    // 5. Greeting / General
    return {
      text: `Hello! I'm **RAJESH AI** (*Powered by RKMIDIGILABS*). I can run a 5-question **Cybersecurity & GRC Readiness Check**, guide you on **ISO 42001 / ISO 27001 / SOC 2**, recommend **AIGP & Corporate Training**, or book your consultation with **Rajesh Kishinchand Bhagia**. How can I help today?`,
      speakText: `Hello! I am Rajesh AI, your personal AI and Cybersecurity Intelligence Companion powered by RKMIDIGILABS. How can I assist your organization today?`,
      speakVariants: {
        'exec-mumbai': 'Namaste! Welcome to RKMIDIGILABS. I am Rajesh, your personal AI and Cybersecurity companion. How may I assist your organization today?',
        'advisor-bengaluru': 'Hello from RKMIDIGILABS! Ask me about ISO 42001, SOC 2, penetration testing, or start a quick GRC readiness check anytime.',
        'mentor-delhi': 'Hi there! Looking for AIGP certification guidance, corporate training, or a quick Cyber GRC health check? Let us get started!',
        'soc-hyderabad': 'Systems ready at RKMIDIGILABS! Ask about live attack defenses, eBPF cryptojacking containment, or commission a Cyber GRC Audit.',
        'auditor-pune': 'Greetings! I can walk you through our GRC Audit Scorecard, ISO compliance frameworks, or schedule a direct session with Rajesh Bhagia.',
      },
      mood: 'greeting',
      actions: [
        { label: 'Start GRC Questionnaire', type: 'start_quiz' },
        { label: 'AI Governance (ISO 42001)', type: 'link', target: '/frameworks' },
        { label: 'Training Recommendations', type: 'link', target: '/courses' },
        { label: 'Book a Consultation →', type: 'scroll', target: '#book-meeting' },
      ],
    };
  }
}
