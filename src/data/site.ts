// Every fact on the site comes from ../../../profile/career-facts.md.
// Don't add claims here that aren't in that file.

export const profile = {
  name: 'Riju Dev Purkayastha',
  handle: 'RIJUDEVx',
  short: 'Riju',
  monogram: 'rd.',
  title: 'Senior Software Engineer',
  tagline: 'I build the backends that products run on, and bring generative AI into them.',
  company: { name: 'Selegic India', url: 'https://selegic.com' },
  city: 'Bengaluru, India',
  timezone: 'Asia/Kolkata',
  email: 'rijudev12@gmail.com',
  workModes: 'Bengaluru · on-site, hybrid or remote',
};

export type Link = { label: string; href: string; icon: string; brand?: string };
export const links: Link[] = [
  { label: 'GitHub', href: 'https://github.com/RIJUDEVx', icon: 'github', brand: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rijudevpurkayastha', icon: 'linkedin', brand: 'linkedin' },
  { label: 'X', href: 'https://x.com/RIJUDEVx', icon: 'x', brand: 'x' },
  { label: 'Resume', href: '/resume.pdf', icon: 'file' },
];

export const education = {
  school: 'Maulana Abul Kalam Azad University of Technology',
  degree: 'B.Tech, Computer Science',
  years: '2018 – 2022',
  cgpa: '8.45',
};

// Icons are thesvg.org brand logos in src/assets/brands/.
export const stackIcons = [
  { label: 'TypeScript', icon: 'typescript' },
  { label: 'Node.js', icon: 'nodedotjs' },
  { label: 'Hono', icon: 'hono' },
  { label: 'PostgreSQL', icon: 'postgresql' },
  { label: 'Cloudflare Workers', icon: 'cloudflare-workers' },
  { label: 'MongoDB', icon: 'mongodb' },
  { label: 'Claude', icon: 'claude' },
  { label: 'React', icon: 'react' },
  { label: 'TanStack', icon: 'tanstack' },
  { label: 'Python', icon: 'python' },
  { label: 'Docker', icon: 'docker' },
  { label: 'GitHub Actions', icon: 'github-actions' },
  { label: 'Salesforce', icon: 'salesforce' },
];

// "Before you hire me" chips. Only questions with confirmed answers.
export const questions = [
  {
    q: 'What do you own?',
    a: 'Selegic CRM’s architecture. I created it from scratch, still write most of its code, review pull requests and mentor the engineers working on it.',
  },
  {
    q: 'What have you built with AI?',
    a: 'The AI layer in Selegic CRM: a chat that streams answers about your records, an agent whose tools only read what the signed-in user can see, and suggested changes that a person accepts, rejects or undoes. The model never writes to a record by itself.',
  },
  {
    q: 'Why backend?',
    a: 'I like the parts users never see but always feel: access control, data that stays correct, releases that don’t break. I still build the frontend when it’s needed.',
  },
  {
    q: 'What have you shipped?',
    a: 'Selegic CRM, which I took to v1.0.0 on my own in five months and is now in pilot with industry users; selegic.com; Doc Gen, which turns Salesforce records into documents; the time-tracking platform Selegic runs on; and Migrata, on Salesforce AppExchange.',
  },
  {
    q: 'Where can you work?',
    a: 'Bengaluru. On-site, hybrid or remote all work for me.',
  },
  {
    q: 'Can you still write code?',
    a: 'Yes, most days. I wrote 487 of the 786 commits in the codebase Selegic CRM lives in.',
  },
];

export type Status = 'pilot' | 'released' | 'withdrawn' | 'appexchange' | 'experimental' | 'opensource';
export const statusLabel: Record<Status, { text: string; short?: string; tone: 'ok' | 'pilot' | 'past' }> = {
  pilot: { text: 'In pilot', tone: 'pilot' },
  released: { text: 'Released', tone: 'ok' },
  appexchange: { text: 'On AppExchange', tone: 'ok' },
  experimental: { text: 'Early and experimental', short: 'Experimental', tone: 'pilot' },
  opensource: { text: 'Open source', tone: 'ok' },
  withdrawn: { text: 'Released, later withdrawn', short: 'Withdrawn', tone: 'past' },
};

// Inline mentions in the About paragraph that open a preview card.
export const previews = {
  crm: { title: 'Selegic CRM', line: 'Multi-tenant CRM platform. Created it from scratch, AI layer included.', href: '/work/selegic-crm', status: 'pilot' as Status },
  migrata: { title: 'Migrata', line: 'Automated multi-org Salesforce data migration that replaced manual CPQ deployments.', href: '/work/migrata', status: 'appexchange' as Status },
  internal: { title: 'Selegic Internal', line: 'The company’s time-tracking and project platform, built end to end.', href: '/work/selegic-internal', status: 'released' as Status },
};

export const experience = {
  company: 'Selegic India',
  role: 'Senior Software Engineer',
  dates: 'Jan 2022 – Present',
  tldr: 'Created Selegic CRM from scratch and took it to its first release on my own in five months. Now I own its architecture and build its AI layer: streamed chat over records, an agent with permission-bound tools, and proposals a person approves. I also have four open source projects: Switch to Classic, Paperless, cf-ci and my agent skills.',
  // The long version walks the whole five years, oldest first. Facts and dates from profile/career-facts.md.
  long: [
    { when: '2022', text: 'Joined as an intern. Built Switch to Classic, a Chrome extension for Salesforce that I then maintained for three years, and Remote Tooling: Angular front ends and Node.js services for field-level security and permission sets.' },
    { when: '2022 – 2024', text: 'Moved to native iOS. On Attenta Yoga: session booking with payments, audio and video players with a mini player and lock-screen controls, a sound mixer and share links, and App Store builds 1.0.5 to 1.0.7. On AttentaFit, in SwiftUI: onboarding, workouts with a custom video player, diet plans and meal logging, trainer booking, chat and subscriptions.' },
    { when: '2023 – 2024', text: 'Salesforce development in Apex and LWC, with GitHub Actions deploying to orgs.' },
    { when: 'Alongside', text: 'Built Migrata, an automated multi-org Salesforce data migration pipeline in Node.js that replaced manual CPQ deployments. It is on AppExchange.' },
    { when: '2024 – 2025', text: 'Started Selegic CRM alone from an empty repository and shipped 1.0.0 in five months. Then rebuilt it as one TypeScript codebase on Cloudflare Workers and PostgreSQL.' },
    { when: '2025 – 2026', text: 'Built Selegic Internal end to end: the time-tracking and project platform the company uses every day, with sign-in, three role tiers and emailed reports.' },
    { when: '2026', text: 'Built Doc Gen, which turns Salesforce records into DOCX and PDF from a web editor, a public API or a button in Salesforce, with rendering in a Python and LibreOffice container. Opened the CRM to outside developers with a public extension SDK and CLI, and redesigned and built selegic.com on my own.' },
    { when: 'Late 2026', text: 'Built the CRM’s AI layer on TanStack AI and Anthropic Claude. Ask is a chat that streams answers about records. Its agent has five tools that read only what the signed-in user can see. Briefings sum up a record with sources, and proposals suggest updates, tasks and notes that a person accepts, rejects or undoes. Token costs are metered, with a monthly cap per workspace.' },
    { when: 'Now', text: 'Own the architecture of Selegic CRM, review code and mentor engineers. Set up how changes ship: a preview of every pull request, 5,400+ tests that gate each release, staged rollouts. 283 of my CRM pull requests have merged since Jul 2026. Cut CRM server response time from 2–7 seconds to under 0.3, and new workspace setup from about 48 seconds to 2–4.' },
  ],
};

export const stack = ['TypeScript', 'Node.js', 'React', 'PostgreSQL', 'MongoDB', 'Generative AI', 'AI agents', 'RAG', 'Model Context Protocol', 'Anthropic Claude', 'Hono', 'Express', 'Cloudflare Workers', 'TanStack', 'Prisma', 'Python', 'Docker', 'GitHub Actions', 'Swift', 'Salesforce'];
