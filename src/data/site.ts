// Site-wide content. Edit here, not in the page files.

export const site = {
  name: 'Blake Reimnitz',
  title: 'Blake Reimnitz — Automation & AI engineer',
  description:
    'Automation and AI engineer in Tampa Bay. RPA, data pipelines and AI tools whose output is cited and checked. Open to forward deployed engineering, AI automation and data roles.',
  email: 'reimnitz123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/blake-reimnitz-052852b7/',
  github: 'https://github.com/SDakota605',
  resume: '/resume.pdf', // drop the PDF into public/resume.pdf
  bookingLink: '', // e.g. a Cal.com or Calendly link; empty shows a placeholder
  startingPrice: '', // e.g. '$4,500'; empty shows a placeholder
};

export const nav = [
  { href: '/projects', label: './projects' },
  { href: '/#experience', label: './experience' },
  { href: '/about', label: './about' },
  { href: '/work-with-me', label: './work-with-me' },
];

export const experience = [
  {
    when: '2026 – Now',
    role: 'Payroll Tax Subject Matter Expert (Contract) · Johnson & Johnson',
    line: 'Payroll tax SME on the divestiture of a J&J business unit: leading UAT of the new entity\'s tax configuration and completing every federal, state and local registration before go-live.',
  },
  {
    when: '2025 – 2026',
    role: 'Senior Tax Analyst · ContinuumCloud',
    line: 'Automated reconciliation and payment tracking with Excel and SQL workflows, and built SQL checks that flag jurisdiction mismatches and missing registrations, across filings for 200+ companies in every U.S. state.',
  },
  {
    when: '2024 – 2025',
    role: 'Senior Payroll Tax Analyst · Johnson & Johnson',
    line: 'Automated quarterly and year-end tax balancing with Alteryx audit workflows, cutting manual validation time 60%, with multi-state filings reconciled at 100% compliance.',
  },
  {
    when: '2023',
    role: 'Senior Payroll Data Governance Analyst · J.P. Morgan Chase',
    line: 'Built SQL-driven automation for payroll data extraction and reporting, Alteryx governance workflows and Tableau dashboards for KPIs and audits; led UAT and data migration during M&A.',
  },
  {
    when: '2022 – 2023',
    role: 'Payroll Tax Analyst · Johnson & Johnson',
    line: 'Supported the ADP SmartCompliance and SAP payroll implementation, registering state and local tax accounts and auditing PECI input data before rollout.',
  },
  {
    when: '2021 – 2022',
    role: 'Payroll Specialist · Bristol Myers Squibb',
    line: 'Ran bi-weekly payroll for 18,000+ U.S. employees and monthly payroll for 1,000+ in Ireland; led payroll software and reporting automation projects under SOX controls.',
  },
  {
    when: '2017 – 2020',
    role: 'Earlier: payroll operations and data roles',
    line: 'Payroll Data Analyst, Payroll Support Specialist III and Payroll Administrator at Insight Global (weekly payroll for 2,600+ contractors at 99.95% accuracy), then Payroll Processor at 4L Lawfirm Services.',
  },
];

export const skills = [
  { group: 'Automation', items: 'UiPath · Power Automate · Alteryx workflows · Python scripting · Excel VBA · SQL-driven reporting' },
  { group: 'Data', items: 'SQL · pandas · Polars · PostgreSQL · DuckDB · Power BI · Tableau' },
  { group: 'AI', items: 'Claude and OpenAI APIs · RAG · pgvector · MCP · LoRA · evals · local LLMs' },
  { group: 'Domain', items: 'Payroll tax (50 states, Canada, Ireland, Puerto Rico) · SOX · data governance · Workday, ADP SmartCompliance, SAP, Oracle HCM · divestitures and M&A' },
];

export const certificationsEarned = 'Alteryx Designer Core · Tableau Desktop Specialist · Advanced SQL for Data Analytics';
export const certifications =
  'Certified Payroll Professional (CPP) · UiPath Agentic Automation Builder Professional · AWS Solutions Architect – Associate · Claude Certified Architect – Foundations';
export const education = 'B.S., Interdisciplinary Social Sciences (Economics, Statistics, Political Science), Florida State University';
