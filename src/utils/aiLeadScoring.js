/**
 * Client-side mirror of server/index.js evaluateAiLeadScore(body)
 * Ensures identical 0–100 AI Lead Scoring & Category thresholds
 * across online API submissions, offline fallbacks, and Admin dashboard sync.
 *
 * Weights (Max 100, clamped 15–98):
 *   - Timeline Urgency: up to 30 pts
 *   - Budget Capacity: up to 25 pts
 *   - Buying Purpose: up to 15 pts
 *   - Plot & Location Specificity: up to 15 pts
 *   - Contact Quality & Custom Notes: up to 15 pts
 *
 * Categories:
 *   - 80–100 : HOT (HIGH PRIORITY)
 *   - 50–79  : WARM (MEDIUM PRIORITY)
 *   - < 50   : COLD (STANDARD)
 */
export function evaluateAiLeadScore(body = {}) {
  let score = 0;
  const reasons = [];

  const rawPlot = String(body.plotNumber || body.targetPlot || body.plot || '').trim();
  const rawLocation = String(body.project || body.location || body.area || '').trim();
  const rawMessage = String(body.message || body.notes || body.specification || '').trim();
  const timeline = String(body.timeline || '').trim();
  const budget = String(body.budget || '').trim();
  const purpose = String(body.purpose || body.paymentMode || '').trim();
  const phoneDigits = String(body.phone || body.mobile || '').replace(/\D/g, '');
  const email = String(body.email || '').trim();

  // 1. TIMELINE URGENCY (up to 30 pts)
  const isLongTerm = /6\+|planning|flexible/i.test(timeline);
  if (/15\s*days|immediate|7\s*days|urgent|ready/i.test(timeline)) {
    score += 30;
    reasons.push('Immediate timeline (within 15 days)');
  } else if (/1\s*to\s*3|30\s*days|1-3/i.test(timeline)) {
    score += 22;
    reasons.push('Near-term timeline (1–3 months)');
  } else if (/3\s*to\s*6|45-60|3-6/i.test(timeline)) {
    score += 12;
    reasons.push('Mid-term timeline (3–6 months)');
  } else if (isLongTerm) {
    score += 5;
    reasons.push('Long-term planning horizon (6+ months)');
  } else {
    score += 18;
    reasons.push('Active callback enquiry');
  }

  // 2. BUDGET CAPACITY (up to 25 pts)
  if (/above\s*₹?\s*1\s*cr|1\s*crore|75\s*lakhs/i.test(budget)) {
    score += 25;
    reasons.push('High-value villa/estate budget (₹75L–₹1Cr+)');
  } else if (/50\s*lakhs|25\s*lakhs|40\.00|35l|30l/i.test(budget)) {
    score += 20;
    reasons.push('Strong plot/villa budget (₹25L–₹75L)');
  } else if (/10\s*lakhs|14\.5|15\s*lakhs|18\.5|20\s*lakhs/i.test(budget)) {
    score += 15;
    reasons.push('DTCP plot budget range (₹10L–₹25L)');
  } else if (/below\s*₹?\s*10/i.test(budget)) {
    score += 6;
    reasons.push('Entry budget (<₹10L — needs advisory)');
  } else {
    score += 12;
    reasons.push('Budget to be confirmed on call');
  }

  // 3. BUYING PURPOSE (up to 15 pts)
  if (/villa|duplex|residential construction/i.test(purpose)) {
    score += 15;
    reasons.push(`Direct construction intent (${purpose})`);
  } else if (/residential plot|plot purchase|house site/i.test(purpose)) {
    score += 13;
    reasons.push('Direct residential plot purchase');
  } else if (/investment|appreciation|nri/i.test(purpose)) {
    score += 10;
    reasons.push('Investment & appreciation buyer');
  } else {
    score += 10;
  }

  // 4. PLOT & LOCATION SPECIFICITY (up to 15 pts)
  const plotDetectedInArea = /\bplot\b|\bp-\d+|\b#\d+/i.test(rawLocation);
  const hasSpecificPlot =
    (rawPlot &&
      !/^(general|general layout enquiry|general enquiry|any|n\/a)$/i.test(rawPlot) &&
      !/general\s*(layout|enquiry)/i.test(rawPlot)) ||
    plotDetectedInArea;
  const hasSpecificLocation = rawLocation && !/all\s*(3\s*)?locations|corridors/i.test(rawLocation);

  if (hasSpecificPlot) {
    score += 15;
    reasons.push(`Specific plot selected (${rawPlot && !/general/i.test(rawPlot) ? rawPlot : rawLocation})`);
  } else if (hasSpecificLocation) {
    score += 7;
    reasons.push(`Target location specified (${rawLocation})`);
  } else {
    score += 4;
  }

  // 5. CONTACT QUALITY & ACTIVITY SIGNALS (up to 15 pts)
  if (phoneDigits.length >= 10) {
    score += 6;
    reasons.push('Verified 10-digit phone');
  }
  if (email && email.includes('@') && email !== 'N/A') {
    score += 3;
    reasons.push('Email verified');
  }

  const isBoilerplateNote =
    !rawMessage ||
    rawMessage.length < 8 ||
    /^(site visit request|interested in dtcp approved layout plot\.?)$/i.test(rawMessage) ||
    /^Enquiry for /i.test(rawMessage) ||
    /^Residential Construction\s*•\s*Site visit request$/i.test(rawMessage);

  const hasCustomNotes = !isBoilerplateNote;
  if (hasCustomNotes) {
    score += 6;
    reasons.push('Custom requirements / specifications provided');
  }

  // HIGH-INTENT OVERRIDE: Specific plot + custom notes + non-long-term timeline
  if (hasSpecificPlot && hasCustomNotes && !isLongTerm) {
    score = Math.max(score, 90);
    reasons.push('HIGH PRIORITY: Specific plot + custom specifications');
  }

  score = Math.min(Math.max(Math.round(score), 15), 98);

  const priority = score >= 80 ? 'HIGH PRIORITY' : score >= 50 ? 'MEDIUM PRIORITY' : 'STANDARD';
  const category = score >= 80 ? 'HOT' : score >= 50 ? 'WARM' : 'COLD';

  const recommendedAction =
    category === 'HOT'
      ? `Call immediately regarding ${hasSpecificPlot ? rawPlot || rawLocation : rawLocation || 'priority plot'}; buyer shows high intent for site visit & booking.`
      : category === 'WARM'
      ? `Follow up within 24 hours with ${hasSpecificLocation ? rawLocation : 'DTCP layout'} pricing sheet, site photos & visit slots.`
      : 'Nurture via WhatsApp brochure & share upcoming phase launches / installment options.';

  return {
    score,
    priority,
    category,
    summary: `AI Intent ${score}/100 (${category} • ${priority}): ${reasons.join('; ')}.`,
    recommendedAction
  };
}

export function getLeadCategory(score) {
  const num = Number(score) || 0;
  if (num >= 80) return 'HOT';
  if (num >= 50) return 'WARM';
  return 'COLD';
}
