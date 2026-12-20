// Used only at build time by scripts/prerender.mjs to ship real HTML,
// so crawlers that don't run JavaScript (most AI bots) still see the content.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { headTags, llmsTxt, robotsTxt, sitemapXml } from './seo'

export const render = () => renderToString(<App />)
