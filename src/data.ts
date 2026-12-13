import cs50Thumb from './assets/images/CS50W-560.jpg'
import cs50Full from './assets/images/CS50W-1400.jpg'
import reactThumb from './assets/images/ReactBasics-560.jpg'
import reactFull from './assets/images/ReactBasics-1380.jpg'

// All resume content lives here, so updating the site means editing this file only.

export const profile = {
  name: 'Clarence Joseph Castro',
  title: 'Application Support Engineer',
  location: 'San Jose, Batangas, Philippines',
  // Status badge in the hero. tone: 'open' (green, available) or 'busy' (amber, engaged).
  status: { label: 'Currently on contract', tone: 'busy' as 'open' | 'busy' },
  email: 'castroclarenceb@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/CastroClarence', display: 'github.com/CastroClarence' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/clarence-joseph-castro/', display: 'linkedin.com/in/clarence-joseph-castro' },
  ],
  summary:
    "I'm Clarence Castro, an Application Support Engineer providing L2 technical support for an enterprise SaaS incident management and workflow automation platform. I troubleshoot REST APIs, webhooks, third-party integrations and SSO/OAuth authentication, investigate issues with Datadog, Bugsnag, Honeycomb and SQL, and work with Engineering to reproduce and resolve defects. A Magna Cum Laude BSIT graduate, I also use AI tools to build custom scripts and workarounds for customers.",
}

export type Img = { thumb: string; full: string; width: number; height: number; alt: string }

export const skills = [
  {
    group: 'Application Support',
    items: ['L2 Technical Support', 'Troubleshooting', 'Root Cause Analysis', 'Log Analysis', 'Defect Reproduction', 'Escalation Management', 'Technical Documentation', 'Customer Communication'],
  },
  {
    group: 'APIs, Integrations & Auth',
    items: ['REST APIs', 'Webhooks', 'Third-party Integrations', 'SAML SSO', 'OAuth 2.0', 'Microsoft Entra ID', 'RBAC'],
  },
  {
    group: 'Monitoring & Support Tools',
    items: ['Datadog', 'Bugsnag', 'Honeycomb', 'Metabase', 'Postman', 'Jira', 'Zendesk', 'Freshdesk'],
  },
  {
    group: 'Development & Databases',
    items: ['SQL', 'PostgreSQL', 'MySQL', 'Python', 'Django', 'Django REST Framework', 'JavaScript', 'TypeScript', 'React', 'Flutter', 'Git'],
  },
]

export type Job = {
  role: string
  org: string
  start: { label: string; iso: string } | null
  end: { label: string; iso: string } | null // null with a start = current role
  details: string[]
  url: string | null
  linkLabel: string | null
  tech: string[]
}

export const experience: Job[] = [
  {
    role: 'Application Support Engineer',
    org: 'Elavize · FireHydrant (Freshworks)',
    start: { label: 'Oct 2025', iso: '2025-10' },
    end: null,
    details: [
      'L2 technical support for FireHydrant, an enterprise SaaS platform for incident management, alerting and workflow automation, maintaining a 100% CSAT score.',
      'Investigate complex application issues through log analysis, exception monitoring, REST API testing and SQL queries.',
      'Troubleshoot REST API, webhook and authentication failures, including SAML SSO, OAuth 2.0, Microsoft Entra ID and RBAC.',
      'Debug integrations with Slack, Microsoft Teams, Jira, Zoom, PagerDuty and Freshservice.',
      'Reproduce customer-reported defects in sandbox environments and work with Engineering to investigate and validate fixes.',
      'Use AI to build custom scripts that give customers workarounds for features FireHydrant does not yet support, alongside APIs, webhooks, Liquid templates and workflow automation.',
    ],
    url: null,
    linkLabel: null,
    tech: ['REST API', 'PostgreSQL', 'Python', 'Datadog', 'Bugsnag', 'Honeycomb', 'Metabase', 'Postman', 'Jira', 'Zendesk'],
  },
  {
    role: 'Front-end Developer Intern',
    org: 'Batangas State University',
    start: null,
    end: null,
    details: [
      'Developed a web and mobile application using React and Flutter.',
      'Integrated the front end with RESTful APIs.',
      'Collaborated with a cross-functional development team to meet sprint goals on schedule.',
      'Used Git and CI/CD pipelines for version control and deployment.',
    ],
    url: 'https://caist.batstateu.edu.ph/behind-the-code/select/clarence-joseph-b.-castro',
    linkLabel: 'Read the feature',
    tech: ['React', 'TypeScript', 'Flutter', 'REST API', 'JWT', 'Git', 'CI/CD'],
  },
]

export const projects = [
  {
    name: 'Servfolio',
    url: 'https://www.youtube.com/watch?v=rR4myOCh-BE',
    linkLabel: 'Demo video',
    details: [
      'Full-stack platform for freelancers and service providers to manage and showcase their work.',
      'Multi-user system with authentication and per-user content management.',
    ],
    tech: ['Django', 'JavaScript', 'Tailwind CSS', 'DaisyUI'],
  },
  {
    name: 'Data-Driven Management System for PAPSAS, Inc. (Capstone)',
    url: 'https://papsasinc.com/about_dev',
    linkLabel: 'Live site',
    details: [
      'Full-featured MIS to manage events, memberships and elections for PAPSAS.',
      'Data analytics with PostgreSQL for performance tracking and decision-making.',
    ],
    tech: ['Django', 'JavaScript', 'CSS', 'Plotly.js'],
  },
  {
    name: 'CS50W – Commerce',
    url: null,
    linkLabel: null,
    details: [
      'Online auction system with listing creation, bidding and user profiles.',
      'Django ORM for secure data handling and backend logic.',
    ],
    tech: ['Django', 'JavaScript'],
  },
]

export const certifications: { name: string; issuer: string; url: string | null; image: Img | null; skills: string[] }[] = [
  {
    name: "CS50's Web Programming with Python and JavaScript",
    issuer: 'Harvard University / edX',
    url: 'https://certificates.cs50.io/48120bdf-bada-4c78-88ee-49283629b348.pdf?size=letter',
    image: { thumb: cs50Thumb, full: cs50Full, width: 560, height: 432, alt: "CS50's Web Programming certificate" },
    skills: ['Django', 'Python', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    name: 'React Basics',
    issuer: 'Meta / Coursera',
    url: 'https://coursera.org/verify/IXKSCIZYW86F',
    image: { thumb: reactThumb, full: reactFull, width: 560, height: 432, alt: 'Meta React Basics course certificate' },
    skills: ['React', 'JavaScript', 'JSX'],
  },
]

