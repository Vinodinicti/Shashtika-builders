import React, { useState } from 'react';
import { evaluateAiLeadScore, getLeadCategory } from '../utils/aiLeadScoring';
import { apiRequest } from '../utils/api';

export default function QuickEnquirySection() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    area: ''
  });
  const [loading, setLoading] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanMobile = formData.mobile.replace(/\D/g, '');
    if (!formData.name.trim() || !cleanMobile) {
      alert('Please fill in your name and mobile number.');
      return;
    }
    if (cleanMobile.length !== 10) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);

    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }) + ', ' + new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });

    const areaTrimmed = formData.area.trim() || 'Kambalampatti, Siruvani & Kovilpalayam';
    const requestBody = {
      customerName: formData.name.trim(),
      phone: formData.mobile.trim(),
      project: areaTrimmed,
      plotNumber: 'General Layout Enquiry',
      message: `Enquiry for ${areaTrimmed}`,
      budget: 'To Be Confirmed',
      timeline: 'Callback Requested',
      purpose: 'Quick Plot / Villa Enquiry',
      paymentMode: 'Quick Plot / Villa Enquiry',
      siteVisitRequested: false
    };

    let savedLead = null;

    try {
      const res = await apiRequest('/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      if (res && res.ok) {
        const data = await res.json();
        if (data.success && data.lead) {
          savedLead = { ...data.lead, date: dateStr };
        }
      }
    } catch (err) {
      // Fall back to local AI scoring & storage when backend is offline
    }

    if (!savedLead) {
      const aiEval = evaluateAiLeadScore(requestBody);
      savedLead = {
        id: `ENQ-${Date.now().toString().slice(-6)}`,
        customerName: requestBody.customerName,
        phone: requestBody.phone,
        email: 'N/A',
        project: requestBody.project,
        purpose: requestBody.purpose,
        timeline: requestBody.timeline,
        budget: requestBody.budget,
        plotNumber: requestBody.plotNumber,
        message: requestBody.message,
        aiScore: aiEval.score,
        aiPriority: aiEval.priority,
        category: aiEval.category,
        aiSummary: aiEval.summary,
        recommendedAction: aiEval.recommendedAction,
        status: 'NEW',
        actionTaken: 'NEW LEAD',
        isNew: true,
        date: dateStr
      };
    }

    // Persist to localStorage and notify Admin Dashboard live
    try {
      const cleanPhone = requestBody.phone.replace(/\D/g, '').slice(-10);
      const existing = JSON.parse(localStorage.getItem('shashtika_enquiries') || '[]');
      const filtered = existing.filter((item) => {
        const p = String(item.phone || '').replace(/\D/g, '').slice(-10);
        return item.id !== savedLead.id && (!cleanPhone || p !== cleanPhone);
      });
      filtered.unshift(savedLead);
      localStorage.setItem('shashtika_enquiries', JSON.stringify(filtered));

      const leadScore = Number(savedLead.aiScore ?? 55);
      const leadCat = savedLead.category || getLeadCategory(leadScore);

      const adminLeads = JSON.parse(localStorage.getItem('shashtika_admin_leads') || '[]');
      const newAdminLead = {
        id: savedLead.id,
        name: savedLead.customerName,
        phone: savedLead.phone,
        email: savedLead.email || 'N/A',
        location: savedLead.project || areaTrimmed,
        purpose: savedLead.purpose || 'Quick Plot / Villa Enquiry',
        budget: savedLead.budget || 'To Be Confirmed',
        timeline: savedLead.timeline || 'Callback Requested',
        targetPlot: savedLead.plotNumber || 'General Layout Enquiry',
        score: leadScore,
        category: leadCat,
        assignedStaff: 'Ramesh Kumar (Senior Sales Lead)',
        actionTaken: 'NEW LEAD',
        isNew: true,
        recommendation: savedLead.recommendedAction || savedLead.aiSummary,
        date: dateStr,
        notes: savedLead.message
      };
      const filteredAdmin = adminLeads.filter((item) => item.id !== newAdminLead.id);
      filteredAdmin.unshift(newAdminLead);
      localStorage.setItem('shashtika_admin_leads', JSON.stringify(filteredAdmin));

      const adminCusts = JSON.parse(localStorage.getItem('shashtika_customers_registry') || '[]');
      const newCustRec = {
        id: `CUST-WEB-${String(savedLead.id).replace(/\D/g, '').slice(-5) || Math.floor(10000 + Math.random() * 90000)}`,
        name: savedLead.customerName,
        phone: savedLead.phone,
        email: savedLead.email || 'N/A',
        requirement: `${savedLead.plotNumber || 'General Layout'} (${savedLead.project || areaTrimmed})`,
        assignedStaff: 'Ramesh Kumar (Senior Sales Lead)',
        actionTaken: 'NEW LEAD',
        stage: 'INQUIRY',
        source: 'WEB ENQUIRY',
        isNew: true,
        date: dateStr,
        notes: savedLead.message
      };
      const filteredCusts = adminCusts.filter((item) => String(item.phone || '').replace(/\D/g, '').slice(-10) !== cleanPhone);
      filteredCusts.unshift(newCustRec);
      localStorage.setItem('shashtika_customers_registry', JSON.stringify(filteredCusts));

      window.dispatchEvent(new Event('shashtika_new_enquiry'));
    } catch (storageErr) {
      console.error('Error caching quick enquiry:', storageErr);
    }

    setSubmittedLead(savedLead);
    setLoading(false);
  };

  return (
    <section id="quick-enquiry-section" className="py-16 creamy-smoky-sandal-canvas border-t border-gold-border/40 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Simple & Clean White Enquiry Card with Luxury Gold Border & Brown/Red Elements */}
        <div className="quick-enquiry-card bg-white border-2 border-gold-primary rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(198,161,91,0.12)_0%,transparent_70%)] pointer-events-none" />

          {/* Header */}
          <div className="quick-enquiry-header text-center max-w-xl mx-auto mb-8">
            <span 
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[1.5px] uppercase text-[#99793B] mb-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <span className="w-5 h-[1.5px] bg-gold-primary inline-block" />
              INSTANT LAYOUT &amp; PLOT ENQUIRY
            </span>
            <h2 className="reviews-main-title" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.04em' }}>
              QUICK PLOT &amp; VILLA ENQUIRY
            </h2>
            <p 
              className="quick-enquiry-subtitle text-xs sm:text-sm text-[#521D24] leading-relaxed font-medium"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Submit your target area and contact details for instant AI lead priority evaluation and project engineer callback.
            </p>
          </div>

          {submittedLead ? (
            <div 
              className="max-w-xl mx-auto p-6 rounded-xl bg-[#FAF7F2] border-2 border-gold-primary shadow-md text-center animate-fadeIn"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <div className="w-12 h-12 rounded-full bg-[#1A0709] text-gold-light text-2xl font-bold flex items-center justify-center mx-auto mb-3 border border-gold-primary/50 shadow-sm">
                ✓
              </div>
              <h4 className="font-heading font-bold text-lg text-[#1A0709] mb-1">
                Enquiry Successfully Submitted!
              </h4>
              <p className="text-xs text-[#521D24] mb-4">
                Lead ID: {submittedLead.id} • Status: <strong className="text-gold-antique">{submittedLead.aiPriority}</strong>
              </p>
              
              <div className="p-3.5 rounded bg-white border border-gold-border/40 text-xs text-[#1A0709] space-y-1 mb-5 text-left shadow-xs">
                <p>AI Score: <strong className="text-gold-antique">{submittedLead.aiScore}/100</strong></p>
                <p>Action: {submittedLead.recommendedAction}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmittedLead(null);
                  setFormData({ name: '', mobile: '', area: '' });
                }}
                className="text-xs text-gold-antique hover:text-[#1A0709] underline uppercase cursor-pointer font-bold tracking-wider"
              >
                ← Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="quick-enquiry-form max-w-2xl mx-auto space-y-3 sm:space-y-4">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                <div>
                  <label 
                    className="block text-[11px] sm:text-xs text-[#1A0709] font-bold uppercase mb-1.5"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '0.08em' }}
                  >
                    FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    className="w-full px-4 py-3 rounded bg-[#FAF7F2] border border-gold-border/70 text-[#1A0709] text-sm placeholder-stone-400 focus:outline-none focus:border-gold-primary focus:bg-white focus:ring-1 focus:ring-gold-primary/30 transition-all font-medium"
                  />
                </div>

                <div>
                  <label 
                    className="block text-[11px] sm:text-xs text-[#1A0709] font-bold uppercase mb-1.5"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '0.08em' }}
                  >
                    MOBILE NO *
                  </label>
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Please enter a 10-digit mobile number"
                    placeholder="e.g. 9842210542"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        mobile: e.target.value.replace(/\D/g, '').slice(0, 10)
                      })
                    }
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    className="w-full px-4 py-3 rounded bg-[#FAF7F2] border border-gold-border/70 text-[#1A0709] text-sm placeholder-stone-400 focus:outline-none focus:border-gold-primary focus:bg-white focus:ring-1 focus:ring-gold-primary/30 transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label 
                  className="block text-[11px] sm:text-xs text-[#1A0709] font-bold uppercase mb-1.5"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '0.08em' }}
                >
                  AREA / LOCATION *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kambalampatti, Siruvani, Kovilpalayam"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  className="w-full px-4 py-3 rounded bg-[#FAF7F2] border border-gold-border/70 text-[#1A0709] text-sm placeholder-stone-400 focus:outline-none focus:border-gold-primary focus:bg-white focus:ring-1 focus:ring-gold-primary/30 transition-all font-medium"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={loading}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '1.2px' }}
                  className="quick-enquiry-submit-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-3.5 rounded bg-[#1A0709] hover:bg-[#2D0E12] text-white text-xs sm:text-sm font-bold uppercase transition-all shadow-md disabled:opacity-50 cursor-pointer border border-gold-primary/40 hover:border-gold-primary"
                >
                  <span>{loading ? 'EVALUATING AI SCORE...' : 'SUBMIT ENQUIRY'}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}
