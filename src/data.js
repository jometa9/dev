// Edit this file to update the portfolio. Everything renders from here.

export const profile = {
  name: 'Joaquin Metayer',
  verified: true,
  headline: 'Software Engineer at Mercado Libre',
  location: 'Cordoba, Argentina Metropolitan Area',
  linkedin: 'https://www.linkedin.com/in/joaquinmetayer/',
  github: 'https://github.com/jometa9',
  email: 'joaquinmetayer@gmail.com',
  phone: '', // e.g. '+54 9 351 123 4567'. Empty = hidden.
  cv: '/Full-Stack_SE_Joaquin_Metayer.pdf',
  avatar: '/avatar.jpg',
  banner: '/banner.svg',
  currentCompany: {
    name: 'Mercado Libre',
    logo: '/mercadolibre.jpg',
    url: 'https://www.mercadolibre.com',
  },
}

export const about =
  'I’m a software engineer at Mercado Libre with a background in distributed systems, software architecture, cloud infrastructure, and technical leadership. My experience spans e-commerce, financial technology, and the development of software products.\nI work extensively with AI, both as a core part of my daily engineering workflow and to build practical solutions for real-world engineering and business challenges. I enjoy translating complex business problems into technical solutions, from design to production.'

// Shown in About like LinkedIn's "Top skills". Keep it to ~5.
export const topSkills = ['Node.js', 'Java', 'Go', 'Next.js', 'React', 'AWS', 'AI']

// Dates: 'YYYY-MM'. end: null = Present. Duration is computed automatically.
// Description: first lines = summary paragraph, lines starting with "- " = bullets.
// Several roles under the same company are grouped like LinkedIn does.
export const experience = [
  {
    company: 'Mercado Libre',
    logo: '/mercadolibre.jpg',
    url: 'https://www.mercadolibre.com',
    roles: [
      {
        title: 'Backend Software Engineer',
        type: 'Full-time',
        start: '2026-09',
        end: null,
        location: 'Córdoba, Argentina - Hybrid',
        description: `- Develop and maintain Java and Go microservices in the Fakes team to prevent counterfeit product listings.
- Work on cloud infrastructure using Fury, an internal platform backed by AWS and Google Cloud.
- Contribute to React applications using the internal Nordic frontend framework.`,
      },
    ],
  },
  {
    company: 'API2 LABS',
    logo: '/logo-api2labs.png',
    url: '',
    roles: [
      {
        title: 'Full-Stack Software Engineer',
        start: '2025-07',
        end: '2026-08',
        location: 'Córdoba, Argentina - Remote',
        description: `Started in 2022 with long-term, project-based client engagements before becoming my primary professional activity.
- Built B2B web applications using React, Next.js, TypeScript, and Node.js.
- Designed service architecture, REST APIs, and real-time integrations.
- Managed cloud infrastructure, CI/CD pipelines, and production deployments.
- Coordinated developers, technical interviews, and hiring; aligned engineering priorities with product and business requirements.`,
      },
    ],
  },
  {
    company: 'BITLOGIC.io',
    logo: '/logo-bitlogic.png',
    url: '',
    roles: [
      {
        title: 'Full-Stack Software Engineer',
        start: '2024-01',
        end: '2025-06',
        location: 'Córdoba, Argentina - Hybrid',
        description: `- Developed and maintained online examination and course equivalency systems for Universidad Siglo 21.
- Implemented features using React, Java, and Spring Boot, integrating REST APIs.
- Contributed to application architecture and technical decisions in collaboration with cross-functional teams.`,
      },
      {
        title: 'Frontend Engineer',
        start: '2023-01',
        end: '2023-12',
        location: 'Córdoba, Argentina - Hybrid',
        description: `- Built Angular interfaces for online appointment scheduling services for the Municipality of Córdoba and the Government of Córdoba Province.
- Integrated .NET backend services through REST APIs.
- Collaborated with backend engineers and other contributors in an Agile environment.`,
      },
    ],
  },
  {
    company: 'sudoQuant',
    logo: '/logo-sudoquant.png',
    url: '',
    roles: [
      {
        title: 'Software Engineer',
        start: '2021-01',
        end: '2022-12',
        location: 'Córdoba, Argentina - Remote',
        description: `- Translated client requirements into technical designs and delivered custom trading software for international clients.
- Developed integrations for MetaTrader 4/5, NinjaTrader 8, and TradingView.
- Implemented trade execution, position management, financial data processing, and automation tools using Python, C#, MQL4, and MQL5.`,
      },
      {
        title: 'Software Developer',
        start: '2018-01',
        end: '2020-12',
        location: 'Córdoba, Argentina - Remote',
        description: `- Built extensions for MetaTrader 4 and NinjaTrader 8 using MQL4 and C#.
- Implemented market visualization and trade-management utilities within existing platforms.
- Tested, debugged, and maintained platform-specific components.`,
      },
    ],
  },
]

export const projects = [
  {
    name: 'IPTRADE',
    description: `Open-source, local-first trading infrastructure for MetaTrader 4, MetaTrader 5, and cTrader.
- Desktop app built with Electron, React, TypeScript and a Rust (Axum) backend, integrating MetaTrader and cTrader through HTTP, WebSockets and TCP.
- Local trade replication, performance analytics, cTrader OAuth and encrypted account state.
- Automated Windows and macOS releases via GitHub Actions.`,
    image: '/project-iptrade.webp',
    demo: 'https://jometa9.github.io/IPTRADE/',
    repo: '',
  },
  {
    name: '5MTRADER',
    description: `Self-hosted trading infrastructure and HTTP API for MetaTrader 5.
- Documented HTTP/JSON API (Swagger) for order execution, account management and market data without a MetaTrader terminal.
- Trade replication, TCP event streaming and state reconciliation after reconnects and restarts.
- Docker-based deployment.`,
    image: '/project-5mtrader.webp',
    demo: 'https://jometa9.github.io/5MT/',
    repo: '',
  },
]

export const certifications = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    logo: '/logo-aws.png',
    issued: '2024-09',
    expires: '2027-09',
    credentialId: '',
    url: '',
  },
  {
    name: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    logo: '/logo-aws.png',
    issued: '2024-06',
    expires: '',
    credentialId: '134357540531719018186',
    url: '',
  },
]

export const skills = [
  { group: 'Languages', items: ['Go', 'Java', 'TypeScript', 'JavaScript', 'Python', 'Rust', 'C#', 'SQL', 'MQL4', 'MQL5', 'Pine Script'] },
  { group: 'Frameworks', items: ['Spring Boot', 'Node.js', 'Express', 'React', 'Next.js', 'Angular', 'Electron', '.NET Core', 'Axum'] },
  { group: 'Cloud & Infrastructure', items: ['AWS', 'Google Cloud (GCP)', 'Docker', 'Cloudflare', 'CI/CD', 'GitHub Actions', 'REST APIs', 'WebSockets', 'TCP'] },
  { group: 'Data & Tools', items: ['PostgreSQL', 'pandas', 'NumPy', 'Git', 'Playwright'] },
  { group: 'Engineering', items: ['Software Architecture', 'Distributed Systems', 'Microservices', 'Technical Leadership', 'Agile'] },
]

export const languages = [
  { name: 'Spanish', level: 'Native or bilingual proficiency' },
  { name: 'English', level: 'Professional working proficiency' },
]
