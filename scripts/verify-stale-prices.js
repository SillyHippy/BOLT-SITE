#!/usr/bin/env node
/**
 * Stale Price / Claim Gate
 * Fails the prebuild if any AI-corpus file or app page carries the retired price ladder
 * ($35/$60/$100/$150/$200/$265 single-attempt/standard/rush/same-day/triple/after-hours,
 * retired $75 courier pricing), the retired 5-7 / 3-5 business-day standard timelines,
 * the retired 24-hour rush/same-day claims, the removed 95% success claims, the 156+
 * review count, the retired all-inclusive / no-mileage / flat-rate pricing claims,
 * or the 3.2-day metric.
 *
 * Patterns are context-anchored so legitimate fees (sheriff $25-$50, court
 * filing $35 + costs, certified mail $35, testimony $150/hour, notary caps,
 * statutory license fees) do not trip the gate.
 *
 * App TSX scope (FIX-SPEC 1E): data/faq-hub.ts + the audited stale-price page set
 * below. Widen to a full walk of every app TSX page once pages outside this list
 * (e.g. attorney-services, apostille, ultimate-guide) are cleaned by their lanes.
 */

const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const TARGETS = [
  'data/faq-hub.ts',
  'public/ai-search',
  'public/ai-assistant',
  'public/.well-known',
  'public/llms.txt',
  'public/llms-full.txt',
  'public/knowledge-graph.json',
  'public/knowledge-graph.jsonld',
  'public/faq-schema.json',
  'public/featured-snippets-schema.json',
  'public/speakable-schema.json',
  'public/local-business-schema.json',
  'public/video-sitemap.xml',
  'public/ai-sitemap.xml',
  // app TSX pages audited for the stale ladder (FIX-SPEC 1D/1E)
  'app/process-serving-statistics-oklahoma/page.tsx',
  'app/blog/how-to-serve-restraining-order-oklahoma/page.tsx',
  'app/law-firm-services/page.tsx',
  'app/(main)/skip-tracing/page.tsx',
  'app/oklahoma-process-server-faq/page.tsx',
  'app/(main)/tulsa-process-server/page.tsx',
  'app/counties/tulsa-county/page.tsx',
  'app/subpoena-service-oklahoma/page.tsx',
  'app/bail-bondsmen-process-serving/page.tsx',
  'app/blog/how-fast-can-process-server-deliver-oklahoma/page.tsx',
  'app/(main)/how-to-serve-legal-papers-oklahoma/page.tsx',
  'app/pdf-tools/page.tsx',
  'app/(main)/courier-services/page.tsx',
  'app/(main)/courier-services-tulsa/page.tsx',
  'app/blog/sheriff-vs-private-process-server-oklahoma/page.tsx',
];

// Per-file, per-line exclusions. Verbatim testimonial quotes keep their wording.
const EXCLUDE_LINES = {
  // testimonial quote spans two lines; keep verbatim wording (FIX-SPEC DO-NOT)
  'public/llms-full.txt': new Set([1938, 1939]),
};

const BANNED = [
  // retired ladder prices in tier context
  { re: /single[- ]attempt[^$\n]{0,40}\$\s?(?:35|30)\b/i, why: 'old single-attempt price ($35/$30)' },
  { re: /posting[^$\n]{0,40}\$\s?35\b/i, why: 'old posting price ($35)' },
  { re: /\bstandard\b[^$\n]{0,40}\$\s?60\b/i, why: 'old standard price ($60)' },
  { re: /\brush\b[^$\n]{0,40}\$\s?100\b/i, why: 'old rush price ($100)' },
  { re: /same[- ]day[^$\n]{0,40}\$\s?(?:150|105)\b/i, why: 'old same-day price ($150/$105)' },
  { re: /after[- ]hours[^$\n]{0,40}\$\s?265\b/i, why: 'old after-hours price ($265)' },
  { re: /emergency[^$\n]{0,40}\$\s?265\b/i, why: 'old emergency price ($265)' },
  { re: /triple[- ]?attempt[^$\n]{0,40}\$\s?200\b/i, why: 'old triple-attempt price ($200)' },
  { re: /\$\s?(52|105)\b/, why: 'retired competitor ladder figure ($52/$105)' },
  { re: /\$\s?75\b/, why: 'retired $75 price point (old courier rush / old stakeout hour rate)' },
  { re: /\$\s?75\s*(?:\/|per\s+)\s*(?:hr|hour)\b/i, why: 'retired stakeout rate ($75/hr)' },
  // retired price ranges
  { re: /\$\s?35\s*-\s*\$\s?(265|200|175)/, why: 'old priceRange ($35-$265/$35-$200/$35-$175)' },
  { re: /\$\s?60\s*-\s*\$\s?265/, why: 'old priceRange ($60-$265)' },
  { re: /\$\s?30\s*-\s*\$\s?265/, why: 'old priceRange ($30-$265)' },
  { re: /\$\s?(85|90)\s*-\s*\$\s?125/, why: 'old standard range ($85/$90-$125)' },
  { re: /\$\s?150\s*-\s*\$\s?200/, why: 'old same-day range ($150-$200)' },
  { re: /\$35-\$50/, why: 'old courier courthouse-filing range ($35-$50)' },
  // retired timelines (standard 5-10 bd, rush 1-3 bd, same-day 4-8 h)
  { re: /5-7 business days|5 to 7 business days/i, why: 'retired standard timeline (5-7 business days)' },
  { re: /3-5 business days|3 to 5 business days/i, why: 'retired standard timeline (3-5 business days)' },
  { re: /(?:rush|same[- ]day|expedited|delivery|attempt)[^.\n]{0,80}within\s+24\s+hours?/i, why: 'retired 24-hour rush/same-day claim' },
  { re: /within\s+24\s+hours?[^.\n]{0,60}(?:rush|same[- ]day|guarantee)/i, why: 'retired 24-hour rush/same-day claim' },
  // llms-corpus FAQ phrase that undercuts the $40 single-attempt anchor
  { re: /starting at \$90/i, why: 'FAQ phrase "starting at $90" undercuts the $40 single-attempt anchor', only: /llms|\.well-known/ },
  // removed claims
  { re: /156\+?\s*(?:verified\s+)?reviews?/, why: 'retired review count (156+)' },
  { re: /"reviewCount"\s*:\s*156/, why: 'retired reviewCount 156' },
  { re: /95(\.\d+)?%/, why: 'removed success-rate claim (95%)' },
  { re: /all[- ]inclusive/i, why: 'retired all-inclusive claim' },
  { re: /no\s+mileage/i, why: 'retired no-mileage claim' },
  { re: /no\s+hidden\s+fees/i, why: 'retired no-hidden-fees claim' },
  { re: /no\s+hidden\s+charges/i, why: 'retired no-hidden-charges claim' },
  { re: /flat[- ]rate/i, why: 'retired flat-rate claim' },
  { re: /3\.2\s+days/i, why: 'retired 3.2-day metric' },
  { re: /per[- ]attempt\s+fees?\s*[:-]?\s*(NO|no|NONE|none)/i, why: 'retired no-per-attempt-fees claim' },
];

const allow = (line, why) => {
  // Legitimate fee contexts that must never trip the gate.
  if (/sheriff/i.test(line) && /\$/.test(line)) return true;
  if (/court\s+filing|filed\s+with\s+court|filing\s+fee/i.test(line) && /\$\s?35\b/.test(line)) return true;
  if (/certified\s+(mail|mailing)/i.test(line) && /\$\s?35\b/.test(line)) return true;
  if (/testimony/i.test(line)) return true;
  if (/national\s+average/i.test(line) && /industry/i.test(line)) return true;
  // Statutory / government fee contexts (license fees, bonds, statutory ranges).
  if (/licen[sc]e|licensing/i.test(line)) return true;
  // Sheriff out-of-state service fee range ($50-$75 / $50.00-$75.00), set by statute.
  if (/\$50\.00?\s*-\s*\$75\.00?/.test(line)) return true;
  // Notary statutory caps ($5 acts, $10,000 bond).
  if (/notary/i.test(line) && (/\$\s?5\b/.test(line) || /10,000/.test(line))) return true;
  // Per-county cost ranges in the statistics estimate table (labeled "estimated" in-page).
  if (/county: '/.test(line) && /cost: '/.test(line)) return true;
  // 24-hour language mandated by statute (emergency protective orders, law enforcement).
  if (/24-hour/.test(why) && /law enforcement|sheriff|statut|O\.S\.|§|emergency/i.test(line)) return true;
  // "starting at $90" is valid when it labels the Standard tier, stakeout per-hour, or any /hour rate.
  if (/starting at \$90/i.test(why) && (/standard/i.test(line) || /\/\s*(?:hr|hour)|per\s+hour/i.test(line) || /stakeout/i.test(line))) return true;
  // Verbatim customer testimonial quotes keep their original wording.
  const t = line.trim();
  if (/no\s+hidden\s+fees/i.test(line) && (t.startsWith('"') || t.endsWith('"'))) return true;
  return false;
};

const violations = [];

const scanFile = (relPath) => {
  const abs = path.join(ROOT, relPath);
  let content;
  try {
    content = fs.readFileSync(abs, 'utf8');
  } catch {
    return;
  }
  const excluded = EXCLUDE_LINES[relPath] || new Set();
  const lines = content.split('\n');
  lines.forEach((line, i) => {
    if (excluded.has(i + 1)) return;
    for (const { re, why, only } of BANNED) {
      if (only && !only.test(relPath)) continue;
      if (re.test(line) && !allow(line, why)) {
        violations.push(`${relPath}:${i + 1}: ${why} :: ${line.trim().slice(0, 120)}`);
      }
    }
  });
};

for (const t of TARGETS) {
  const abs = path.join(ROOT, t);
  if (!fs.existsSync(abs)) continue;
  if (fs.statSync(abs).isDirectory()) {
    for (const f of fs.readdirSync(abs).sort()) {
      const p = path.join(abs, f);
      if (fs.statSync(p).isFile()) scanFile(path.join(t, f));
    }
  } else {
    scanFile(t);
  }
}

if (violations.length > 0) {
  console.error(`❌ STALE PRICE / CLAIM GATE FAILED — ${violations.length} violation(s):`);
  for (const v of violations) console.error('  ' + v);
  console.error('\nFix these before deploying: the corpus and pages must carry the current ladder');
  console.error('($40/$90/$130/$180/$255/$295), 170+ reviews @ 4.9, and starting-rates pricing language.');
  process.exit(1);
}

console.log('✅ Stale price / claim gate passed — corpus and app pages are on the current ladder.');
