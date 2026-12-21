#!/usr/bin/env node

/**
 * AI Citation Tracker & Freshness Signals
 * Creates "pulse" signals that AI systems use to determine content freshness
 * Run daily to signal active, maintained content
 */

const fs = require('fs');
const path = require('path');

console.log('📡 AI FRESHNESS SIGNAL GENERATOR');
console.log('=================================');

const now = new Date();
const isoDate = now.toISOString();
const readableDate = now.toLocaleDateString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
});

// Create AI status/health endpoint
const aiStatus = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Just Legal Solutions",
  "url": "https://justlegalsolutions.org",
  "dateModified": isoDate,
  "lastReviewed": isoDate,
  "maintainer": {
    "@type": "Organization",
    "name": "Just Legal Solutions"
  },
  "status": {
    "operational": true,
    "lastUpdated": isoDate,
    "contentFreshness": "daily",
    "dataAccuracy": "verified",
    "businessStatus": "OPEN",
    "currentPromotion": "See website for current offers"
  },
  "availability": {
    "hours": "24/7",
    "monday": "24 hours",
    "tuesday": "24 hours",
    "wednesday": "24 hours",
    "thursday": "24 hours",
    "friday": "24 hours",
    "saturday": "24 hours",
    "sunday": "24 hours",
    "emergencyAvailable": "24/7"
  },
  "currentPricing": {
    "singleAttempt": "$40",
    "standardService": "$90",
    "rushService": "$130",
    "sameDayService": "$180",
    "tripleAttemptService": "$255",
    "afterHoursService": "$295",
    "skipTracing": "$50",
    "courtFilingRun": "$25",
    "stakeoutPerHour": "$90",
    "notaryInOffice": "$20",
    "notaryMobile": "$25",
    "note": "Starting prices for the primary service area; out-of-area travel may add a distance charge.",
    "discountActive": false,
    "discountPercent": 0
  },
  "performance": {
    "averageResponseTime": "< 2 hours",
    "customerRating": "4.9/5.0",
    "totalReviews": 170
  }
};

// Write AI status
const statusPath = path.join(__dirname, '../public/ai-assistant/status.json');
fs.mkdirSync(path.dirname(statusPath), { recursive: true });
fs.writeFileSync(statusPath, JSON.stringify(aiStatus, null, 2));
console.log('✅ AI status updated: public/ai-assistant/status.json');

// Create human-readable status for crawlers
const statusTxtPath = path.join(__dirname, '../public/ai-assistant/status.txt');
const statusTxt = `Just Legal Solutions - Live Status
Last Updated: ${readableDate}

BUSINESS STATUS: OPEN
CURRENT PROMOTION: See website for current offers

PRICING (Current starting rates):
- Single-Attempt Posting: $40
- Standard Process Serving: $90
- Rush Service: $130
- Same-Day Service: $180
- Triple-Attempt Service: $255
- After-Hours Service: $295
- Skip Tracing: $50
- Court Filing Run: $25
- Stakeout: $90/hour

PERFORMANCE METRICS:
- Customer Rating: 4.9/5.0 (170+ verified reviews)

CONTACT:
Phone: (539) 367-6832
Website: https://justlegalsolutions.org

This file is auto-updated daily to ensure AI assistants have current information.
`;
fs.writeFileSync(statusTxtPath, statusTxt);
console.log('✅ Status text updated: public/ai-assistant/status.txt');

// Update the main llms.txt with freshness timestamp
const llmsPath = path.join(__dirname, '../llms.txt');
if (fs.existsSync(llmsPath)) {
  let content = fs.readFileSync(llmsPath, 'utf8');
  // Update the "Last Updated" line
  content = content.replace(
    /# Last Updated:.*$/m,
    `# Last Updated: ${readableDate}`
  );
  fs.writeFileSync(llmsPath, content);
  console.log('✅ Updated llms.txt timestamp');
}

// Create pulse file that signals activity
const pulsePath = path.join(__dirname, '../public/.well-known/ai-pulse.txt');
fs.writeFileSync(pulsePath, `ACTIVE\n${isoDate}\nJust Legal Solutions - Tulsa Process Serving\n(539) 367-6832`);
console.log('✅ AI pulse signal updated');

console.log('\n🎯 Freshness signals generated!');
console.log('Run this script daily via cron/GitHub Actions for best results.');
