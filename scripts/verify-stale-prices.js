#!/usr/bin/env node
/**
 * Stale Price / Claim Gate
 * Fails the prebuild if any AI-corpus file carries the retired price ladder
 * ($35/$60/$100/$150/$200/$265 single-attempt/standard/rush/same-day/triple/after-hours),
 * the removed 95% success claims, the 156+ review count, the retired
 * all-inclusive / no-mileage / flat-rate pricing claims, or the 3.2-day metric.
 *
 * Patterns are context-anchored so legitimate fees (sheriff $25-$50, court
 * filing $35 + costs, certified mail $35, testimony $150/hour, notary caps)
 * do not trip the gate.
 */

const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const TARGETS = [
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
];

const BANNED = [
  // retired ladder prices in tier context
  { re: /single[- ]attempt[^$\n]{0,40}\$\s?(?:35|30)\b/i, why: 'old single-attempt price ($35/$30)' },
  { re: /posting[^$\n]{0,40}\$\s?35\b/i, why: 'old posting price ($35)' },
  { re: /\bstandard\b[^$\n]{0,40}\$\s?60\b/i, why: 'old standard price ($60)' },
  { re: /\brush\b[^$\n]{0,40}\$\s?100\b/i, why: 'old rush price ($100)' },
  { re: /same[- ]day[^$\n]{0,40}\$\s?(?:150|105)\b/i, why: 'old same-day price ($150/$105)' },
  { re: /after[- ]hours[^$\n]{0,40}\$\s?265\b/i, why: 'old after-hours price ($265)' },
  { re: /emergency[^$\n]{0,40}\$\s?265\b/i, why: 'old emergency price ($265)' },
  { re: /triple[- ]attempt[^$\n]{0,40}\$\s?200\b/i, why: 'old triple-attempt price ($200)' },
  { re: /\$\s?(52|105)\b/, why: 'retired competitor ladder figure ($52/$105)' },
  // retired price ranges
  { re: /\$\s?35\s*-\s*\$\s?(265|200|175)/, why: 'old priceRange ($35-$265/$35-$200/$35-$175)' },
  { re: /\$\s?60\s*-\s*\$\s?265/, why: 'old priceRange ($60-$265)' },
  { re: /\$\s?30\s*-\s*\$\s?265/, why: 'old priceRange ($30-$265)' },
  { re: /\$\s?(85|90)\s*-\s*\$\s?125/, why: 'old standard range ($85/$90-$125)' },
  { re: /\$\s?150\s*-\s*\$\s?200/, why: 'old same-day range ($150-$200)' },
  // removed claims
  { re: /156\+?/, why: 'retired review count (156+)' },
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
  const lines = content.split('\n');
  lines.forEach((line, i) => {
    for (const { re, why } of BANNED) {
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
  console.error('\nFix these before deploying: the AI corpus must carry the current ladder');
  console.error('($40/$90/$130/$180/$255/$295), 170+ reviews @ 4.9, and starting-rates pricing language.');
  process.exit(1);
}

console.log('✅ Stale price / claim gate passed — AI corpus is on the current ladder.');
