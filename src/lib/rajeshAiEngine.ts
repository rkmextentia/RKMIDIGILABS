export interface RajeshAction {
  label: string;
  type: 'scroll' | 'modal' | 'link' | 'whatsapp' | 'quiz_answer' | 'start_quiz';
  target?: string;
  value?: string;
  service?: string;
}

export interface RajeshResponse {
  text: string;
  speakText?: string;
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
      speakText: `Let's start your 5-question Cybersecurity and GRC readiness check. Question 1: Are your privileged accounts protected with FIDO2 hardware keys?`,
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
        speakText: `Got it. Next question on ${next.domain}.`,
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
      speakText: `Your Cybersecurity and GRC readiness score is ${score} percent, rated ${tier}. Let's schedule a consultation to review your next steps.`,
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
