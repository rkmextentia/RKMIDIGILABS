---
title: "₹92.54 Crore, 65,000 Accounts & a Pune Couple: How Investigators Traced the First Arrests in the Bank of Maharashtra Cyber Fraud"
date: 2026-12-28
category: "India Cyber Safety"
tags: ["Bank of Maharashtra", "Cyber Fraud", "Digital Forensics", "SOC Training", "Mule Accounts", "Maker-Checker", "India Cyber Safety"]
summary: "A cybersecurity breakdown of how Pune Police traced ₹92.54 crore across 65,000+ bank accounts and 57 banks to make the first arrests in the Bank of Maharashtra cyber fraud case — and what every defender must learn from it."
image: "/images/blog-bom-forensics-tracing.jpg"
featured: true
published: true
readTime: "7 min read"
author: "RKMIDIGILABS"
---

In a case that has gripped India's banking and cybersecurity community, **Pune Police** made the first arrests in the **₹92.54-crore Bank of Maharashtra (BoM) cyber fraud** — arresting a Pune-based couple, **Mayur Bafna (42)** and **Shruti Bafna (40)**, after tracing a sprawling money trail spanning **over 65,000 bank accounts** and freezing roughly **₹21 crore**.

Many people ask: *when stolen money is split across more than a thousand transactions and tens of thousands of accounts, how do investigators actually catch the people behind it?*

The short answer: **it is all cybersecurity — digital forensics, financial-trail analytics, identity correlation, and disciplined SOC-style investigation.**

---

## Verified Case Snapshot

According to published reports from Moneycontrol, Hindustan Times, The Print, Livemint, and The New Indian Express:

- **Amount Siphoned:** Approximately **₹92.54 crore** between **December 14 and 17**, targeting high-value institutional corporate accounts, including those linked to the **Board of Control for Cricket in India (BCCI)** and Maharashtra's **Mukhya Mantri Gram Sadak Yojana** (Rural Road Development Department).
- **Attack Vector (Modus Operandi):** Attackers allegedly compromised Bank of Maharashtra's corporate bulk payment portal (**MahaPay**) and manipulated its internal dual-approval **maker-checker** control along with the **OTP verification** mechanism.
- **Velocity & Spread:** **1,113 unauthorized transactions** were pushed across **57 different banks** to disperse the funds rapidly before automated holds could stop them.
- **Investigation Scale:** Investigators have scrutinized **65,000+ bank accounts** in the money trail and frozen roughly **₹21 crore** so far.
- **First Arrests:** Pune Police arrested **Mayur and Shruti Bafna** during early-morning raids; investigators allege they operated accounts tied to roughly **₹1.30 crore** of the diverted funds. *(Note: The investigation is ongoing and allegations are subject to judicial proceedings.)*

---

## Step by Step: How Investigators Caught the Couple

Even sophisticated cyber-heists leave **immutable digital, financial, and behavioral footprints**. Here is how law enforcement and cyber-forensics teams narrow a 65,000-account maze down to real individuals:

### 1. Following the Layer-by-Layer Money Trail (Mule Account Graphing)
Hackers rarely move stolen crores straight into a personal account. Instead, they fan money out into **mule accounts** — often shell companies, rented accounts, or compromised business entities — to slow down tracking.

Investigators map every transfer like a **network graph** (source → Layer 1 → Layer 2 → Layer 3 → cash-out). By flagging abnormal transaction spikes across 57 banks, Pune Police isolated **₹1.30 crore** routed into an account tied to a Bengaluru-registered trading firm (**Confortima Trading Private Ltd**). When they checked who actually controlled that account, they discovered it was being **actively operated by outside individuals rather than its nominal directors**.

### 2. Digital Footprint & Identity Correlation
Once a suspect account is isolated, cybercrime teams correlate digital metadata:
- **Login & IP telemetry** (device fingerprints, mobile tower locations, app access patterns)
- **KYC & telecom records** linking SIM cards, Aadhaar, and PAN documents
- **Control artifacts** showing who holds the active banking tokens, debit cards, and OTP-receiving handsets

That correlation led investigators directly to the Pune couple — originally from Chandrapur and Chhatrapati Sambhajinagar — living in Pune.

### 3. Early-Morning Raids & Physical-Digital Evidence Seizure
Following intelligence gathering, Pune Police conducted early-morning raids and recovered classic mule-network operational artifacts:
- Multiple **mobile phones and SIM cards** (used to receive banking OTPs and operate payment apps)
- **Debit cards** from multiple banks and **blank cheques**
- Multiple **identity documents** (Aadhaar and PAN cards)
- **₹3.40+ lakh in cash**

In cybercrime investigations, seizing active devices before they are wiped or factory-reset is crucial for preserving chat logs, wallet apps, and login histories.

### 4. Tracing the Crypto Off-Ramp (Blockchain Forensics)
During court remand proceedings, prosecutors stated that stolen funds moving through the network were **converted into cryptocurrency**. While criminals often assume crypto guarantees anonymity, public blockchains are **permanent ledgers**. Investigators trace wallet hops toward centralized exchanges (off-ramps) where KYC records can expose the ultimate beneficiaries.

### 5. Cross-State Crime Database Correlation
The investigation also revealed prior cyber-fraud or cheating cases linked to the couple across **Hyderabad, Vadodara, Chandrapur, and Chhatrapati Sambhajinagar**. Modern cybercrime policing relies heavily on **inter-state pattern matching** — connecting repeat phone numbers, mule-account behaviors, and device identifiers across jurisdictions.

---

## Why This Matters: It Is All Cybersecurity

Whether you are a **banking professional**, a **software engineer**, a **GRC/compliance officer**, or a **student**, the Bank of Maharashtra case is a textbook demonstration of both **preventive** and **detective** cybersecurity:

1. **Maker-Checker & OTP Integrity Must Be Hardened:** Dual-authorization controls only work when the maker and checker sessions, devices, and OTP channels are cryptographically isolated and protected against tampering or privilege escalation.
2. **Transaction-Velocity Anomaly Detection Saves Crores:** 1,113 bulk payouts in a tight window across 57 banks is a textbook **SOC / fraud-monitoring alert** pattern. Early automated circuit breakers can freeze high-risk flows in seconds rather than days.
3. **Shell-Entity & Mule Monitoring Matters:** Continuous monitoring of corporate account takeover, sudden director-vs-operator mismatches, and rapid pass-through transfers is critical for banks and regulators alike.
4. **Incident Response & Forensic Readiness Win Cases:** Preserving clean audit logs, API telemetry, IP logs, and immutable payment-portal trails is the difference between a cold case and fast arrests + ₹21 crore frozen.

---

## Want to Understand How Cyber Defense & Forensics Really Work? Let's Connect

Every major cyber incident proves that **India needs more trained cybersecurity defenders, SOC analysts, and GRC professionals** who understand how attacks happen, how portals are protected, and how digital evidence is traced.

If you want to learn **SOC operations, Cybersecurity, Digital Forensics fundamentals, GRC, RMF, or AI Governance** — or if your team wants a practical awareness or readiness session — **let's connect with RKMIDIGILABS.**

- **Name / Entity:** Rajesh Kishinchand Bhagia — **RKMIDIGILABS**
- **Email:** [rkmvedant@gmail.com](mailto:rkmvedant@gmail.com)
- **Phone / WhatsApp:** [+91 8421801742](https://wa.me/918421801742)
- **Explore Trainings:** [RKMIDIGILABS Training](/training)
- **Contact Page:** [Contact Us](/contact)
- **Book a Free Consultation:** [Schedule Online](/#book-meeting)

---

### Sources & Further Reading
- [Moneycontrol — Rs 92.54 crore, 65,000 bank accounts and a Pune couple: First arrests in Bank of Maharashtra cyber fraud](https://www.moneycontrol.com/news/business/rs-92-54-crore-65-000-bank-accounts-and-a-pune-couple-first-arrests-in-bank-of-maharashtra-cyber-fraud-14111834.html)
- [The Print — Pune couple held in Bank of Maharashtra ₹92.54 crore cyber fraud case](https://theprint.in/)
- [Hindustan Times — Bank of Maharashtra cyber fraud investigation & arrests](https://www.hindustantimes.com/)
- [The New Indian Express — MahaPay maker-checker tampering & Pune Police raids](https://www.newindianexpress.com/)
