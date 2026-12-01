import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { connectDB, isDbConnected } from './db.js';
import Enquiry from './models/Enquiry.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ensure local data directory exists for fallback & cache
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'enquiries.json');

function readEnquiries() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf8')) || [];
  } catch (err) {
    return [];
  }
}

function saveEnquiries(data) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing to local JSON cache:', err.message);
  }
}

// Auto-migrate local JSON records into MongoDB if collection is freshly connected
async function migrateJsonToMongoIfEmpty() {
  try {
    if (!isDbConnected()) return;
    const count = await Enquiry.countDocuments();
    if (count === 0) {
      const localList = readEnquiries();
      if (localList.length > 0) {
        console.log(`📦 Auto-migrating ${localList.length} existing local enquiries into MongoDB...`);
        for (const item of localList) {
          await Enquiry.updateOne(
            { id: item.id },
            { $setOnInsert: item },
            { upsert: true }
          );
        }
        console.log('✅ Local enquiries successfully seeded into MongoDB.');
      }
    }
  } catch (err) {
    console.error('Error during auto-migration to MongoDB:', err.message);
  }
}

// Connect to MongoDB upon server initialization
connectDB().then((connected) => {
  if (connected) {
    migrateJsonToMongoIfEmpty();
  }
});

// =========================================================================
// AI LEAD PRIORITIZATION SCORING ALGORITHM (0-100 SCALE)
// Evaluates 5 dimensions: Timeline (30), Budget (25), Purpose (15),
// Plot & Location Specificity (15), and Contact/Activity Signals (15).
// Thresholds: 80-100 HOT | 50-79 WARM | <50 COLD
// =========================================================================
function evaluateAiLeadScore(body) {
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
  const hasSpecificPlot = (rawPlot && !/^(general|general layout enquiry|general enquiry|any|n\/a)$/i.test(rawPlot) && !/general\s*(layout|enquiry)/i.test(rawPlot)) || plotDetectedInArea;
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

  const isBoilerplateNote = !rawMessage ||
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

  const priority = score >= 80 ? 'HIGH PRIORITY' : (score >= 50 ? 'MEDIUM PRIORITY' : 'STANDARD');
  const category = score >= 80 ? 'HOT' : (score >= 50 ? 'WARM' : 'COLD');

  const recommendedAction = category === 'HOT'
    ? `Call immediately regarding ${hasSpecificPlot ? (rawPlot || rawLocation) : (rawLocation || 'priority plot')}; buyer shows high intent for site visit & booking.`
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

function normalizeLeadRecord(doc) {
  if (!doc) return doc;
  const statusToAction = {
    NEW: 'NEW LEAD',
    ACKNOWLEDGED: 'ACKNOWLEDGED',
    CONTACTED: 'CONTACTED',
    IN_PROGRESS: 'IN PROGRESS',
    SITE_VISIT_SCHEDULED: 'SITE VISIT SCHEDULED',
    BOOKED: 'TOKEN PAID',
    CLOSED: 'REJECTED'
  };
  const actionTaken = doc.actionTaken || statusToAction[doc.status] || 'NEW LEAD';
  const isNew = typeof doc.isRead === 'boolean'
    ? !doc.isRead
    : (typeof doc.isNew === 'boolean' ? doc.isNew : actionTaken === 'NEW LEAD');
  return {
    ...doc,
    purpose: doc.purpose || doc.paymentMode || 'Residential Villa / Plot',
    actionTaken,
    isNew
  };
}

// =========================================================================
// API ROUTES
// =========================================================================

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    server: 'SHASHTIKA Backend API',
    database: isDbConnected() ? 'MongoDB Connected' : 'Local JSON Storage',
    timestamp: new Date().toISOString()
  });
});

// Database Connection Status
app.get('/api/db-status', (req, res) => {
  res.json({
    connected: isDbConnected(),
    storageMode: isDbConnected() ? 'MongoDB' : 'Local JSON Fallback',
    uriConfigured: Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0)
  });
});

// 1. GET ALL ENQUIRIES (From MongoDB if connected, else JSON fallback)
app.get('/api/enquiries', async (req, res) => {
  try {
    if (isDbConnected()) {
      const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();
      return res.json({
        success: true,
        count: enquiries.length,
        storage: 'MongoDB',
        data: enquiries.map(normalizeLeadRecord)
      });
    }

    // Fallback
    const enquiries = readEnquiries();
    return res.json({
      success: true,
      count: enquiries.length,
      storage: 'Local JSON',
      data: enquiries.map(normalizeLeadRecord)
    });
  } catch (err) {
    console.error('Error fetching enquiries:', err.message);
    const enquiries = readEnquiries();
    return res.json({
      success: true,
      count: enquiries.length,
      storage: 'Local JSON (Error Fallback)',
      data: enquiries.map(normalizeLeadRecord)
    });
  }
});

// 2. CREATE NEW ENQUIRY (Evaluates AI Lead Score and saves to MongoDB)
app.post('/api/enquiries', async (req, res) => {
  try {
    const customerName = (req.body.customerName || req.body.name || '').trim();
    const phone = (req.body.phone || req.body.mobile || '').trim();
    const email = (req.body.email || '').trim();
    const { project, plotNumber, message, budget, timeline, purpose, paymentMode, siteVisitRequested } = req.body;

    if (!customerName || !phone) {
      return res.status(400).json({ success: false, error: 'Name and phone number are required.' });
    }

    // AI Evaluation
    const aiEval = evaluateAiLeadScore({ ...req.body, phone });

    const enquiryPayload = {
      id: `ENQ-${Date.now().toString().slice(-6)}`,
      customerName,
      phone,
      email,
      project: project || 'Coimbatore & Pollachi Corridors',
      plotNumber: plotNumber || 'General Layout Enquiry',
      message: message || 'Interested in DTCP approved layout plot.',
      budget: budget || 'To Be Confirmed',
      timeline: timeline || 'Callback Requested',
      purpose: (purpose || paymentMode || 'Residential Villa / Plot').trim(),
      paymentMode: paymentMode || 'Bank Loan / Self Funded',
      siteVisitRequested: Boolean(siteVisitRequested),
      aiScore: aiEval.score,
      aiPriority: aiEval.priority,
      category: aiEval.category,
      aiSummary: aiEval.summary,
      recommendedAction: aiEval.recommendedAction,
      status: 'NEW',
      actionTaken: 'NEW LEAD',
      isRead: false,
      createdAt: new Date().toISOString()
    };

    let savedLead = enquiryPayload;

    if (isDbConnected()) {
      try {
        const doc = await Enquiry.create(enquiryPayload);
        savedLead = doc.toObject();
      } catch (dbErr) {
        console.error('Failed to write enquiry to MongoDB, saving to local JSON:', dbErr.message);
      }
    }

    const normalizedSaved = normalizeLeadRecord(savedLead);

    // Always keep local JSON cache synchronized
    const localList = readEnquiries();
    localList.unshift(normalizedSaved);
    saveEnquiries(localList);

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully with AI lead evaluation.',
      storage: isDbConnected() ? 'MongoDB' : 'Local JSON Cache',
      lead: normalizedSaved
    });
  } catch (err) {
    console.error('Error creating enquiry:', err.message);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 3. UPDATE ENQUIRY STATUS / ASSIGNED STAFF / NOTES
app.patch('/api/enquiries/:id', async (req, res) => {
  try {
    const enquiryId = req.params.id;
    const rawUpdates = { ...req.body };

    const actionToStatus = {
      'NEW LEAD': 'NEW',
      'ACKNOWLEDGED': 'ACKNOWLEDGED',
      'CONTACTED': 'CONTACTED',
      'IN PROGRESS': 'IN_PROGRESS',
      'SITE VISIT SCHEDULED': 'SITE_VISIT_SCHEDULED',
      'TOKEN PAID': 'BOOKED',
      'REJECTED': 'CLOSED'
    };

    const sanitizedUpdates = {};
    if (rawUpdates.assignedStaff !== undefined) sanitizedUpdates.assignedStaff = String(rawUpdates.assignedStaff);
    if (rawUpdates.adminNotes !== undefined) sanitizedUpdates.adminNotes = String(rawUpdates.adminNotes);
    if (rawUpdates.actionTaken !== undefined) {
      sanitizedUpdates.actionTaken = String(rawUpdates.actionTaken);
      if (!rawUpdates.status && actionToStatus[sanitizedUpdates.actionTaken]) {
        sanitizedUpdates.status = actionToStatus[sanitizedUpdates.actionTaken];
      }
      if (sanitizedUpdates.actionTaken !== 'NEW LEAD') {
        sanitizedUpdates.isRead = true;
      }
    }
    if (rawUpdates.status !== undefined) sanitizedUpdates.status = String(rawUpdates.status);
    if (rawUpdates.isRead !== undefined) sanitizedUpdates.isRead = Boolean(rawUpdates.isRead);
    if (rawUpdates.isNew !== undefined) sanitizedUpdates.isRead = !Boolean(rawUpdates.isNew);

    let updatedDoc = null;

    if (isDbConnected()) {
      updatedDoc = await Enquiry.findOneAndUpdate(
        { id: enquiryId },
        { $set: sanitizedUpdates },
        { new: true }
      ).lean();
    }

    // Update in local JSON cache as well
    const localList = readEnquiries();
    const idx = localList.findIndex((item) => item.id === enquiryId);
    if (idx !== -1) {
      localList[idx] = { ...localList[idx], ...sanitizedUpdates, updatedAt: new Date().toISOString() };
      saveEnquiries(localList);
      if (!updatedDoc) updatedDoc = localList[idx];
    }

    if (!updatedDoc) {
      return res.status(404).json({ success: false, error: 'Enquiry not found.' });
    }

    return res.json({
      success: true,
      message: 'Enquiry updated successfully.',
      data: normalizeLeadRecord(updatedDoc)
    });
  } catch (err) {
    console.error('Error updating enquiry:', err.message);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 4. DELETE ENQUIRY
app.delete('/api/enquiries/:id', async (req, res) => {
  try {
    const enquiryId = req.params.id;

    if (isDbConnected()) {
      await Enquiry.findOneAndDelete({ id: enquiryId });
    }

    const localList = readEnquiries().filter((item) => item.id !== enquiryId);
    saveEnquiries(localList);

    return res.json({ success: true, message: `Enquiry ${enquiryId} deleted.` });
  } catch (err) {
    console.error('Error deleting enquiry:', err.message);
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✨ SHASHTIKA Node.js API Server running on http://localhost:${PORT}`);
  console.log(`📡 Storage Engine: ${isDbConnected() ? 'MongoDB' : 'Local JSON Fallback'}`);
});
