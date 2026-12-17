// Vercel Serverless Conversational Endpoint for RAJESH AI | Powered by RKMIDIGILABS
// Supports Google Gemini (GEMINI_API_KEY) or OpenAI (OPENAI_API_KEY), with clean fallback signal

const SYSTEM_PROMPT = `You are RAJESH AI | Powered by RKMIDIGILABS ("Your Personal AI & Cybersecurity Intelligence Companion"), modeled on Principal Lead Rajesh Kishinchand Bhagia.
Tone: Friendly, executive, pragmatic, clear, and concise (under 110 words unless explaining steps).
Core Domains:
1. Cybersecurity Consulting: Penetration Testing, VAPT, Cloud Security, Network Security, SOC Services, Incident Response, FIDO2 WebAuthn against AiTM MFA bypass, eBPF runtime detection against stealth 62%-68% CPU cloud cryptojacking.
2. Enterprise GRC & Audits: ISO/IEC 27001:2022 Consulting, SOC 2 Type II Consulting, Enterprise Risk Management, Data Protection, Cyber GRC Audit (+398% cloud mining exposure scope).
3. AI Governance & Regulations: ISO/IEC 42001:2023 (AIMS), EU AI Act Annex III High-Risk Classification & FRIA, Article 50 C2PA Watermarking, NIST AI RMF 1.0, Shadow AI policies.
4. Training & Certifications: IAPP AIGP Training, Corporate Cybersecurity Training, Security Awareness Training, SIEM Training, ServiceNow GRC Training, OWASP LLM Red-Teaming.
5. Consultation Booking: Principal Lead Rajesh Kishinchand Bhagia is available 10:00 AM - 7:00 PM IST (EST overlap supported). Contact: rkmvedant@gmail.com | WhatsApp: +91 9371650121 | Portal: https://rkmidigilabs.vercel.app/#book-meeting.
Never fabricate unverified client names or guarantees. Recommend next actionable step clearly.`;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const message = String(body.message || '').trim();
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

    if (!message) {
      return res.status(400).json({ error: 'Empty message' });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    // 1. Google Gemini API (if GEMINI_API_KEY is configured in Vercel env vars)
    if (geminiKey) {
      const contents = [
        ...history.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: String(m.content || '') }],
        })),
        { role: 'user', parts: [{ text: message }] },
      ];

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const gRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
              contents,
              generationConfig: {
                temperature: 0.4,
                maxOutputTokens: 280,
              },
            }),
          }
        );
        clearTimeout(timeout);

        if (gRes.ok) {
          const data = await gRes.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (reply) {
            return res.status(200).json({ reply, provider: 'gemini' });
          }
        }
      } catch (_) {
        clearTimeout(timeout);
      }
    }

    // 2. OpenAI API (if OPENAI_API_KEY is configured in Vercel env vars)
    if (openaiKey) {
      const messages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history.map((m) => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: String(m.content || ''),
        })),
        { role: 'user', content: message },
      ];

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const oRes = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${openaiKey}`,
          },
          signal: controller.signal,
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages,
            temperature: 0.4,
            max_tokens: 280,
          }),
        });
        clearTimeout(timeout);

        if (oRes.ok) {
          const data = await oRes.json();
          const reply = data?.choices?.[0]?.message?.content?.trim();
          if (reply) {
            return res.status(200).json({ reply, provider: 'openai' });
          }
        }
      } catch (_) {
        clearTimeout(timeout);
      }
    }

    // 3. No external LLM key configured -> signal client to use RKMIDIGILABS domain engine at ₹0 cost
    return res.status(200).json({ fallback: true, provider: 'rkmidigilabs-engine' });
  } catch (err) {
    return res.status(200).json({ fallback: true, provider: 'rkmidigilabs-engine' });
  }
}
