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

const TODO = '[One line: the automation, data or AI result, with a number]';

export const experience = [
  { when: 'Now', role: 'Independent consultant · Automation & AI', line: TODO },
  { when: '2026 –', role: 'Sr. Payroll Tax Analyst · Johnson & Johnson', line: TODO },
  { when: '2025', role: 'Sr. Tax Analyst · ContinuumCloud', line: TODO },
  { when: '2023', role: 'Sr. Payroll Data Governance Data Analyst · JPMorgan Chase & Co.', line: TODO },
  { when: '2021 – 2022', role: 'Payroll Tax Analyst · Johnson & Johnson · Payroll Specialist · Bristol Myers Squibb', line: TODO },
  {
    when: '2017 – 2020',
    role: 'Earlier: payroll operations and data roles',
    line: 'Payroll Data Analyst (Insight Global), Payroll Processor (4L Lawfirm Services), Payroll Support Specialist III, Payroll Administrator',
  },
];

export const skills = [
  { group: 'Automation', items: 'UiPath · Power Automate · Alteryx · Python scripting · process discovery' },
  { group: 'Data', items: 'SQL · pandas · Polars · PostgreSQL · DuckDB · Power BI · Tableau' },
  { group: 'AI', items: 'Claude and OpenAI APIs · RAG · pgvector · MCP · LoRA · evals · local LLMs' },
  { group: 'Domain', items: 'Payroll tax · SOX · data governance · Workday, ADP, Oracle HCM · multi-country payroll' },
];

export const certifications =
  'UiPath Agentic Automation Builder Professional · AWS Solutions Architect – Associate · Claude Certified Architect – Foundations';
export const education = 'B.S., Florida State University';
