/**
 * Move county short-slug 301 rules to the top of public/_redirects (after /index.html).
 * Cloudflare Pages only applies ~306 rules from this file in practice when many
 * lower-priority rules precede them; Bing 404s on /counties/payne etc. need these first.
 *
 * Usage: node scripts/prioritize-county-redirects.mjs
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REDIRECTS = path.join(__dirname, '..', 'public', '_redirects');

const COUNTY_LINE = /^(\/counties\/[^\s]+)\s+(\/counties\/[^\s]+)\s+301\s*$/;
const TWIN_MARKER = '# ── 12. Trailing-slash twins';
const TWIN_REGEN = '# regen: node scripts/prioritize-county-redirects.mjs';
const RULE_LINE = /^(\S+)\s+(\S+)\s+(301|302)\s*$/;
const EXTRA_PRIORITY = [
  '/compare/process-server-vs-sheriff /process-server-vs-sheriff 301',
  '/counties/le-flore /counties/leflore-county 301',
];

/** @param {string} text */
function parseLines(text) {
  return text.split(/\r?\n/);
}

async function main() {
  const raw = await fs.readFile(REDIRECTS, 'utf8');
  const lines = parseLines(raw);

  // The trailing-slash twin block is fully generated: it sits at the very end
  // of the file, so drop everything from its marker onward and regenerate it
  // from the base rules below. This keeps repeated runs byte-identical.
  const twinStart = lines.findIndex((l) => l.trim().startsWith(TWIN_MARKER));
  if (twinStart !== -1) lines.length = twinStart;

  /** @type {string[]} */
  const countyRules = [];
  /** @type {Set<string>} */
  const countySources = new Set();
  /** @type {string[]} */
  const rest = [];

  for (const line of lines) {
    const t = line.trim();
    if (t.startsWith('# ── 0b. Priority SEO redirects')) continue;
    if (t === '# regen: node scripts/prioritize-county-redirects.mjs') continue;
    if (t.startsWith(TWIN_MARKER) || t === TWIN_REGEN) continue;
    const m = t.match(COUNTY_LINE);
    if (m && !m[1].endsWith('-county') && m[2] === `${m[1]}-county`) {
      if (!countySources.has(m[1])) {
        countyRules.push(`${m[1]} ${m[2]} 301`);
        countySources.add(m[1]);
      }
      continue;
    }
    if (t.startsWith('# ── 10b. County short slug')) continue;
    if (t === '/compare/process-server-vs-sheriff /process-server-vs-sheriff 301') continue;
    if (t === '/counties/le-flore /counties/leflore-county 301') continue;
    rest.push(line);
  }

  countyRules.sort((a, b) => a.localeCompare(b));

  /** @type {string[]} */
  const priorityBlock = [...EXTRA_PRIORITY, ...countyRules];

  const header = [
    '# ── 0b. Priority SEO redirects (county short slugs, compare alias) ──',
    '# regen: node scripts/prioritize-county-redirects.mjs',
    ...priorityBlock,
    '',
  ].join('\n');

  const idx = rest.findIndex((l) => l.trim() === '/index.html / 301');
  if (idx === -1) throw new Error('Could not find /index.html redirect anchor');

  const out = [...rest.slice(0, idx + 1), '', ...header.split('\n'), ...rest.slice(idx + 1)];

  // Point legacy compare hops directly at canonical comparison page
  const fixed = out.map((line) => {
    const t = line.trim();
    if (t === '/process-server-vs-constable /compare/process-server-vs-sheriff 301') {
      return '/process-server-vs-constable /process-server-vs-sheriff 301';
    }
    if (t === '/sheriff-vs-process-server /compare/process-server-vs-sheriff 301') {
      return '/sheriff-vs-process-server /process-server-vs-sheriff 301';
    }
    return line;
  });

  // ── 12. Trailing-slash twins ─────────────────────────────────────────
  // Every active rule source that lacks a `/`-suffixed twin gets one, so the
  // slash variant of a legacy URL 301s straight to the same final target
  // (no chains). Sources that already have a twin rule are left untouched.
  const rules = [];
  for (const line of fixed) {
    const m = line.trim().match(RULE_LINE);
    if (m) rules.push({ src: m[1], target: m[2], status: m[3] });
  }
  const sources = new Set(rules.map((r) => r.src));
  const emittedTwins = new Set();
  const twins = [];
  for (const { src, target, status } of rules) {
    if (src === '/' || src.endsWith('/') || src.includes('*')) continue;
    if (src.split('/').pop().includes('.')) continue; // asset paths: no meaningful slash twin
    const twin = `${src}/`;
    if (sources.has(twin) || emittedTwins.has(twin)) continue;
    emittedTwins.add(twin);
    // Normalize a slash-y target to its canonical no-slash form so the twin
    // can never chain into another rule.
    const normTarget = target !== '/' && target.endsWith('/') ? target.replace(/\/+$/, '') : target;
    twins.push(`${twin} ${normTarget} ${status}`);
  }
  twins.sort((a, b) => a.localeCompare(b));
  const twinBlock = ['', TWIN_MARKER + ' (auto-generated) ──', TWIN_REGEN, ...twins].join('\n');

  await fs.writeFile(REDIRECTS, (fixed.join('\n') + twinBlock + '\n').replace(/\n{3,}/g, '\n\n') + '\n', 'utf8');
  console.log(`Prioritized ${priorityBlock.length} county/compare rules after /index.html; emitted ${twins.length} trailing-slash twins`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
