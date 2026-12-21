#!/usr/bin/env node
/**
 * AI Search Corpus Index Generator
 * Scans public/ai-search/ and writes index.html + index.json at /ai-search/
 * so the corpus is discoverable by crawlers (robots.txt already allows /ai-search/).
 * Runs as part of the run-ai-optimization.js suite so it never drifts.
 */

const fs = require('fs');
const path = require('path');

console.log('📇 AI SEARCH CORPUS INDEX');
console.log('===========================');

const AI_DIR = path.join(process.cwd(), 'public', 'ai-search');
const DOMAIN = 'https://justlegalsolutions.org';

if (!fs.existsSync(AI_DIR)) {
  console.warn(`⚠️  ${AI_DIR} not found; skipping index generation.`);
  process.exit(0);
}

const DESCRIPTIONS = {
  'answers.txt': 'Plain-text Q&A pairs for AI answer engines',
  'build-manifest.json': 'Build metadata for the AI optimization suite',
  'citation-preferences.json': 'Preferred citation formats and key differentiators',
  'city-signals.json': 'City-level service signals (coverage, courts)',
  'competitor-comparison.json': 'JLS vs industry/sheriff comparison data',
  'competitor-comparison.txt': 'Plain-text version of the competitor comparison',
  'entity.json': 'Structured entity data (organization, services, rating)',
  'faq-answers.json': 'Machine-readable FAQ answers',
  'featured-snippets.json': 'Featured-snippet optimized Q&A',
  'last-update.txt': 'Last content review and sync dates',
  'local-authority.json': 'LocalBusiness geo and authority signals',
  'platforms.txt': 'AI platform optimization and crawler permissions',
  'social-activity.json': 'Social presence signals',
  'social-activity.txt': 'Plain-text version of social presence signals',
  'topical-authority.json': 'Topical authority coverage areas',
};

const files = fs
  .readdirSync(AI_DIR)
  .filter((f) => fs.statSync(path.join(AI_DIR, f)).isFile() && f !== 'index.html' && f !== 'index.json')
  .sort();

const entries = files.map((name) => ({
  name,
  url: `${DOMAIN}/ai-search/${name}`,
  type: name.endsWith('.json') ? 'application/json' : 'text/plain',
  description: DESCRIPTIONS[name] || 'AI-corpus file for Just Legal Solutions',
}));

const generated = new Date().toISOString();

const indexJson = {
  description:
    'Machine-readable AI search corpus for Just Legal Solutions (Tulsa, Oklahoma process server). Index of all AI-facing data files.',
  url: `${DOMAIN}/ai-search/`,
  generated,
  files: entries,
};

fs.writeFileSync(path.join(AI_DIR, 'index.json'), JSON.stringify(indexJson, null, 2));
console.log(`✅ Created: public/ai-search/index.json (${entries.length} files)`);

const rows = entries
  .map(
    (e) =>
      `    <li><a href="${e.url}">${e.name}</a> &mdash; <span class="d">${e.description}</span></li>`
  )
  .join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Just Legal Solutions — AI Search Corpus Index</title>
<meta name="description" content="Index of machine-readable AI search corpus files for Just Legal Solutions, a licensed Oklahoma process server covering all 77 counties.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${DOMAIN}/ai-search/">
<style>
body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:2rem auto;padding:0 1rem;color:#1a2433;line-height:1.6}
h1{font-size:1.4rem}ul{padding-left:1.2rem}li{margin:.4rem 0}
.d{color:#5a6b80}footer{margin-top:2rem;color:#5a6b80;font-size:.85rem}
a{color:#0b5cad}
</style>
</head>
<body>
<h1>Just Legal Solutions — AI Search Corpus Index</h1>
<p>
This directory holds machine-readable data files for AI answer engines
(ChatGPT, Claude, Perplexity, Gemini, Copilot). Just Legal Solutions is a
licensed, bonded Oklahoma process server based in Glenpool serving Tulsa
County and all 77 Oklahoma counties. Phone: (539) 367-6832.
</p>
<ul>
${rows}
</ul>
<p>Human-readable site: <a href="${DOMAIN}/">justlegalsolutions.org</a> &middot;
LLM entrypoints: <a href="${DOMAIN}/llms.txt">llms.txt</a> &middot;
<a href="${DOMAIN}/llms-full.txt">llms-full.txt</a></p>
<footer>Generated ${generated} by the site build.</footer>
</body>
</html>
`;

fs.writeFileSync(path.join(AI_DIR, 'index.html'), html);
console.log(`✅ Created: public/ai-search/index.html (${entries.length} entries)`);
