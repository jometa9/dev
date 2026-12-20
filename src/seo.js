// Builds everything search engines and AI crawlers read, straight from data.js:
// <head> tags, JSON-LD, robots.txt, sitemap.xml and llms.txt.
import { about, certifications, experience, languages, profile, projects, skills, topSkills } from './data'
import { formatMonth, yearsOfExperience } from './utils'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const abs = (site, path) => (!path || /^https?:/.test(path) ? path : `${site}${path}`)
const list = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items.join(''))

export function seoData() {
  const years = yearsOfExperience(experience)
  const city = profile.location.replace(/ Metropolitan Area$/, '')
  const title = `${profile.name} - ${profile.headline}`
  const description = `${profile.name} is a ${profile.headline} based in ${city} with ${years}+ years of experience building backend and full-stack systems with ${list(topSkills)}.`
  return { years, city, title, description }
}

export function headTags(site) {
  const { years, city, title, description } = seoData()
  const url = `${site}/`
  const image = abs(site, profile.avatar)
  const keywords = [profile.name, profile.headline, 'Software Engineer', 'Backend Engineer', 'Full-Stack Engineer', ...topSkills, city]

  const person = {
    '@type': 'Person',
    '@id': `${url}#person`,
    name: profile.name,
    url,
    image,
    jobTitle: profile.headline.replace(/ at .*$/, ''),
    description,
    email: profile.email ? `mailto:${profile.email}` : undefined,
    telephone: profile.phone || undefined,
    address: { '@type': 'PostalAddress', addressLocality: city.split(',')[0].trim(), addressCountry: city.split(',').at(-1).trim() },
    worksFor: profile.currentCompany && { '@type': 'Organization', name: profile.currentCompany.name, url: profile.currentCompany.url },
    sameAs: [profile.linkedin, profile.github].filter(Boolean),
    knowsAbout: [...new Set([...topSkills, ...skills.flatMap((g) => g.items)])],
    knowsLanguage: languages.map((l) => l.name),
    hasCredential: certifications.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.name,
      credentialCategory: 'certification',
      recognizedBy: { '@type': 'Organization', name: c.issuer },
      dateCreated: c.issued || undefined,
    })),
    hasOccupation: { '@type': 'Occupation', name: profile.headline.replace(/ at .*$/, ''), experienceRequirements: `${years}+ years` },
  }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    name: title,
    description,
    mainEntity: person,
  }

  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="keywords" content="${esc(keywords.join(', '))}" />`,
    `<meta name="author" content="${esc(profile.name)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" type="text/plain" href="${site}/llms.txt" title="LLM-friendly profile" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="profile:first_name" content="${esc(profile.name.split(' ')[0])}" />`,
    `<meta property="profile:last_name" content="${esc(profile.name.split(' ').slice(1).join(' '))}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

export const robotsTxt = (site) => `# Search engines and AI crawlers are welcome.
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${site}/sitemap.xml
`

export const sitemapXml = (site) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><priority>1.0</priority></url>
  <url><loc>${site}/llms.txt</loc><priority>0.5</priority></url>
</urlset>
`

// Plain-markdown profile for AI assistants (llms.txt convention).
export function llmsTxt(site) {
  const { description } = seoData()
  const range = (r) => `${formatMonth(r.start)} – ${formatMonth(r.end)}`
  const out = [`# ${profile.name}`, '', `> ${description}`, '', ...about.split('\n'), '']

  out.push('## Contact', '')
  if (profile.email) out.push(`- Email: ${profile.email}`)
  if (profile.phone) out.push(`- Phone: ${profile.phone}`)
  if (profile.linkedin) out.push(`- LinkedIn: ${profile.linkedin}`)
  if (profile.github) out.push(`- GitHub: ${profile.github}`)
  if (profile.cv) out.push(`- CV (PDF): ${abs(site, profile.cv)}`)
  out.push(`- Location: ${profile.location}`, '')

  out.push('## Top skills', '', topSkills.join(', '), '')

  out.push('## Experience', '')
  for (const c of experience) {
    for (const r of c.roles) {
      out.push(`### ${r.title} - ${c.company}`, '', `${range(r)}${r.location ? ` - ${r.location}` : ''}`, '')
      if (r.description) out.push(r.description.trim(), '')
    }
  }

  out.push('## Projects', '')
  for (const p of projects) {
    out.push(`### ${p.name}`, '')
    if (p.demo) out.push(`${p.demo}`, '')
    out.push(p.description.trim(), '')
  }

  out.push('## Certifications', '')
  for (const c of certifications) out.push(`- ${c.name} - ${c.issuer}${c.issued ? ` - Issued ${formatMonth(c.issued)}` : ''}`)
  out.push('', '## Skills', '')
  for (const g of skills) out.push(`- ${g.group}: ${g.items.join(', ')}`)
  out.push('', '## Languages', '', languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(', '), '')
  return out.join('\n')
}
