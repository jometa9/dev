// Runs after `vite build`: renders the app to static HTML, injects SEO tags,
// and writes robots.txt, sitemap.xml and llms.txt into dist/.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { build } from 'vite'

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = (process.env.SITE_URL || (vercelUrl ? `https://${vercelUrl}` : '')).replace(/\/+$/, '')
if (!site) console.warn('[prerender] SITE_URL not set: canonical and og:image URLs will be relative.')

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: 'dist-ssr', emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } } },
})
const { render, headTags, llmsTxt, robotsTxt, sitemapXml } = await import(new URL('../dist-ssr/entry-server.mjs', import.meta.url))

const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!--seo-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('[prerender] dist/index.html is missing <!--seo--> or <div id="root"></div>')
}
const html = template
  .replace(/\s*<title>.*?<\/title>/, '') // dev-only title; the generated one replaces it
  .replace('<!--seo-->', headTags(site))
  .replace('<div id="root"></div>', `<div id="root">${render()}</div>`)

await writeFile('dist/index.html', html)
await writeFile('dist/llms.txt', llmsTxt(site))
if (site) {
  await writeFile('dist/robots.txt', robotsTxt(site))
  await writeFile('dist/sitemap.xml', sitemapXml(site))
}
await rm('dist-ssr', { recursive: true, force: true })
console.log(`[prerender] done${site ? ` for ${site}` : ''}`)
