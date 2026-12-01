import React, { useState } from 'react';
import { evaluateAiLeadScore, getLeadCategory } from '../utils/aiLeadScoring';
import { apiRequest } from '../utils/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: 'Kambalampatti',
    purpose: '2 BHK Individual Villa',
    timeline: 'Within 15 Days (Immediate)',
    budget: 'Below ₹10 Lakhs',
    plot: '',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
    setFormData((prev) => ({ ...prev, [name]: nextValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanPhoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.name.trim() || !cleanPhoneDigits) {
      setErrorMessage('Please fill in your name and phone number.');
      return;
    }
    if (cleanPhoneDigits.length !== 10) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      return;
    }

    setSubmitting(true);

    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }) + ', ' + new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });

    let savedRecord = null;
    const enquiryBody = {
      customerName: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      project: formData.location,
      plotNumber: formData.plot.trim() || 'General Layout Enquiry',
      budget: formData.budget,
      timeline: formData.timeline,
      purpose: formData.purpose,
      paymentMode: formData.purpose,
      siteVisitRequested: !/6\+|planning/i.test(formData.timeline),
      message: formData.message.trim()
        ? `${formData.purpose} • ${formData.message.trim()}`
        : `${formData.purpose} • Site visit request`
    };

    try {
      const res = await apiRequest('/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiryBody)
      });

      if (res && res.ok) {
        const data = await res.json();
        if (data.success && data.lead) {
          savedRecord = {
            ...data.lead,
            date: dateStr
          };
        }
      }
    } catch (err) {
      console.log('Backend API offline, saving locally to localStorage.');
    }

    if (!savedRecord) {
      const aiEval = evaluateAiLeadScore({
        ...enquiryBody,
        message: formData.message.trim()
      });

      savedRecord = {
        id: `ENQ-${Date.now().toString().slice(-6)}`,
        customerName: enquiryBody.customerName,
        phone: enquiryBody.phone,
        email: enquiryBody.email || 'N/A',
        project: enquiryBody.project,
        purpose: enquiryBody.purpose,
        timeline: enquiryBody.timeline,
        budget: enquiryBody.budget,
        plotNumber: enquiryBody.plotNumber,
        message: formData.message.trim() || 'Site visit request',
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

    // Save to local storage for persistence across customer and admin portals
    try {
      const existing = JSON.parse(localStorage.getItem('shashtika_enquiries') || '[]');
      const cleanPhone = formData.phone.replace(/[^0-9]/g, '').slice(-10);
      const filtered = existing.filter((item) => {
        const p = (item.phone || '').replace(/[^0-9]/g, '').slice(-10);
        return item.id !== savedRecord.id && (!cleanPhone || p !== cleanPhone);
      });
      filtered.unshift(savedRecord);
      localStorage.setItem('shashtika_enquiries', JSON.stringify(filtered));

      const leadScore = Number(savedRecord.aiScore ?? 60);
      const leadCategory = savedRecord.category || getLeadCategory(leadScore);

      // Also directly add to Admin Leads for immediate visibility in Admin Portal on top
      const adminLeads = JSON.parse(localStorage.getItem('shashtika_admin_leads') || '[]');
      const newAdminLead = {
        id: savedRecord.id,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || 'N/A',
        location: formData.location,
        purpose: formData.purpose,
        budget: formData.budget,
        timeline: formData.timeline,
        targetPlot: formData.plot.trim() || 'General Layout',
        score: leadScore,
        category: leadCategory,
        assignedStaff: 'Ramesh Kumar (Senior Sales Lead)',
        actionTaken: 'NEW LEAD',
        isNew: true,
        recommendation: savedRecord.recommendedAction || savedRecord.aiSummary || 'Direct call from Senior Project Engineer within 30 minutes',
        date: dateStr,
        notes: `${formData.purpose} • ${formData.message.trim() || 'Site visit request via Contact Page'}`
      };
      const filteredAdmin = adminLeads.filter((item) => item.id !== newAdminLead.id);
      filteredAdmin.unshift(newAdminLead);
      localStorage.setItem('shashtika_admin_leads', JSON.stringify(filteredAdmin));

      // Also directly add to Customer Details registry on top
      const adminCusts = JSON.parse(localStorage.getItem('shashtika_customers_registry') || '[]');
      const newCustRec = {
        id: `CUST-WEB-${savedRecord.id.replace(/\D/g, '').slice(-5) || Math.floor(10000 + Math.random() * 90000)}`,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || 'N/A',
        requirement: `${formData.plot.trim() || 'General Layout'} (${formData.location})`,
        assignedStaff: 'Ramesh Kumar (Senior Sales Lead)',
        stage: 'INQUIRY',
        source: 'WEB ENQUIRY',
        isNew: true,
        date: dateStr,
        notes: `${formData.purpose} • ${formData.message.trim() || 'Site visit request via Contact Page'}`
      };
      const filteredCusts = adminCusts.filter((item) => (item.phone || '').replace(/\D/g, '').slice(-10) !== cleanPhone);
      filteredCusts.unshift(newCustRec);
      localStorage.setItem('shashtika_customers_registry', JSON.stringify(filteredCusts));

      window.dispatchEvent(new Event('shashtika_new_enquiry'));
    } catch (e) {
      console.error(e);
    }

    setSubmitting(false);
    setSubmittedLead(savedRecord);

    alert(`Thank you, ${formData.name.trim()}!\n\nYour enquiry has been received. Our project engineer in ${formData.location} will get in touch with you shortly at +91 ${formData.phone.trim()} to confirm your site visit and plot layout details.`);

    // Reset form fields
    setFormData({
      name: '',
      phone: '',
      email: '',
      location: 'Kambalampatti',
      purpose: '2 BHK Individual Villa',
      timeline: 'Within 15 Days (Immediate)',
      budget: 'Below ₹10 Lakhs',
      plot: '',
      message: ''
    });
  };

  return (
    <div className="contact-page-container bg-[#F8F3EA] min-h-screen text-[#1A0709]">
      {/* =========================================================================
          HERO COMPACT SECTION (100% VIEWPORT SCREEN FIT MATCHING HOME HERO)
          ========================================================================= */}
      <section className="contact-hero-section hero-100vh-section">
        {/* Full Edge-to-Edge Background Image */}
        <div className="contact-hero-bg-img" />

        {/* Rich Luxury Dark Vignette Overlay */}
        <div className="contact-hero-fade" />

        {/* Main Container - Exact matching max-w-[1320px] and alignment as Home, Plots & Gallery Hero */}
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 w-full flex flex-col justify-center h-full relative z-[3] flex-1">
          <div className="hero-fit-content">
            <h1 className="hero-headline">
              <span className="gold-hero-badge">CONTACT SHASHTIKA</span><br />
              <span className="home-hero-title-line" style={{ color: '#E5D2A6' }}>LET'S BUILD</span><br />
              <span className="home-hero-title-line" style={{ color: '#E5D2A6' }}>YOUR FUTURE</span>
            </h1>

            <div className="flex flex-wrap items-center gap-4 mt-6">
              <a
                href="#enquiry-form-section"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('enquiry-form-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-gold-primary text-espresso-950 font-mono text-[0.78rem] font-extrabold tracking-[1.5px] border border-gold-light hover:bg-gold-light transition-all shadow-[0_6px_20px_rgba(0,0,0,0.4)] cursor-pointer"
              >
                SEND ENQUIRY
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#plots"
                className="inline-flex items-center gap-2 px-5 py-3 rounded border-[1.8px] border-gold-primary text-cream font-mono text-[0.78rem] font-extrabold tracking-[1.5px] bg-gold-primary/20 backdrop-blur-md hover:bg-gold-primary hover:text-espresso-950 transition-all shadow-[0_4px_18px_rgba(0,0,0,0.4)] cursor-pointer"
              >
                VIEW PLOTS MAP
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          MAIN CONTACT & SITE VISIT ENQUIRY SECTION (EXACT MATCH TO REFERENCE)
          ========================================================================= */}
      <section className="py-16 md:py-24" id="contact-main-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="contact-grid">
            
            {/* LEFT COLUMN: DIRECT CONTACT & ADVISORY */}
            <div className="contact-info-box">
              <span className="architectural-tag" style={{ color: 'var(--gold-antique)', marginBottom: '10px', display: 'inline-block' }}>
                DIRECT ASSISTANCE
              </span>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.45rem',
                fontWeight: 700,
                color: '#1A0709',
                marginBottom: '10px'
              }}>
                SPEAK TO OUR PROPERTY EXPERTS
              </h3>
              <p style={{ color: '#521D24', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '24px' }}>
                Have questions about DTCP layouts, pricing, or custom villa construction? Our dedicated property advisors are ready to assist you.
              </p>

              <div className="contact-details-grid grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 font-body text-sm text-[#1A0709]">
                {/* Phone Helpline */}
                <div className="contact-detail-card p-3 rounded-lg bg-[#FAF6EE] border border-gold-border/40 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1A0709] text-gold-light flex items-center justify-center shrink-0 shadow-sm">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-wider text-gold-antique uppercase font-bold block">
                      CALL &amp; WHATSAPP
                    </span>
                    <a href="tel:+919363599754" className="font-bold text-[#1A0709] hover:text-gold-primary transition-colors text-[0.88rem] sm:text-sm block mt-0.5">
                      +91 93635 99754
                    </a>
                  </div>
                </div>

                {/* WhatsApp Quick Chat */}
                <a
                  href="https://wa.me/919363599754?text=Hello%20SHASHTIKA,%20I%20am%20interested%20in%20plots/construction"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-card p-3 rounded-lg bg-[#FAF6EE] border border-gold-border/40 flex items-center gap-3 hover:border-gold-primary transition-colors no-underline group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#1A0709] text-gold-light border border-gold-border/60 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#2D0E12] group-hover:border-gold-primary group-hover:scale-105 transition-all">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.031 0C5.385 0 0 5.386 0 12.031c0 2.124.553 4.197 1.604 6.02L0 24l6.155-1.614A11.968 11.968 0 0 0 12.03 24c6.645 0 12.03-5.385 12.03-12.031C24.06 5.386 18.675 0 12.031 0zm.012 22.012c-1.808 0-3.585-.486-5.143-1.408l-.369-.219-3.817 1.001 1.019-3.721-.241-.383A9.99 9.99 0 0 1 2.012 12.03c0-5.524 4.496-10.02 10.031-10.02 5.524 0 10.02 4.496 10.02 10.02 0 5.536-4.496 10.012-10.02 10.012zm5.503-7.519c-.302-.152-1.785-.881-2.062-.981-.277-.101-.479-.152-.68.152-.202.302-.782.981-.959 1.183-.176.201-.353.226-.655.075-1.745-.875-2.894-1.559-4.04-3.535-.302-.52.302-.482.864-1.608.101-.201.05-.378-.025-.529-.075-.152-.68-1.636-.932-2.24-.244-.588-.493-.508-.68-.518-.176-.009-.378-.009-.58-.009-.201 0-.528.075-.804.378-.277.302-1.057 1.032-1.057 2.518 0 1.486 1.082 2.92 1.233 3.122.151.201 2.128 3.25 5.156 4.558 2.164.935 2.809.845 3.791.7.636-.094 1.785-.73 2.037-1.435.252-.705.252-1.309.176-1.435-.076-.125-.278-.201-.58-.352z" />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-wider text-gold-antique uppercase font-bold block">
                      WHATSAPP DIRECT
                    </span>
                    <span className="font-bold text-[#1A0709] group-hover:text-gold-primary transition-colors text-[0.88rem] sm:text-sm block mt-0.5">
                      Chat with Us →
                    </span>
                  </div>
                </a>

                {/* Email Address */}
                <div className="contact-detail-card p-3 rounded-lg bg-[#FAF6EE] border border-gold-border/40 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1A0709] text-gold-light flex items-center justify-center shrink-0 shadow-sm">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2"/>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-wider text-gold-antique uppercase font-bold block">
                      EMAIL ADVISORY
                    </span>
                    <a href="mailto:shashtikadevelopers@gmail.com" className="font-bold text-[#1A0709] hover:text-gold-primary transition-colors text-[0.82rem] sm:text-xs block mt-0.5 break-all">
                      shashtikadevelopers@gmail.com
                    </a>
                  </div>
                </div>

                {/* Instagram Link */}
                <a
                  href="https://www.instagram.com/shashtikadevelopers?obrf=cnducHcweGx5OGxz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-card p-3 rounded-lg bg-[#FAF6EE] border border-gold-border/40 flex items-center gap-3 hover:border-gold-primary transition-colors no-underline group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#1A0709] text-gold-light border border-gold-border/60 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#E1306C] group-hover:border-[#E1306C] group-hover:scale-105 transition-all">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-wider text-gold-antique uppercase font-bold block">
                      INSTAGRAM
                    </span>
                    <span className="font-bold text-[#1A0709] group-hover:text-[#E1306C] transition-colors text-[0.82rem] sm:text-xs block mt-0.5 truncate">
                      @shashtikadevelopers
                    </span>
                  </div>
                </a>

                {/* Office Address */}
                <div className="contact-detail-card p-3 rounded-lg bg-[#FAF6EE] border border-gold-border/40 flex items-start gap-3 sm:col-span-2">
                  <div className="w-9 h-9 rounded-full bg-[#1A0709] text-gold-light flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-wider text-gold-antique uppercase font-bold block">
                      OFFICE ADDRESS
                    </span>
                    <span className="font-bold text-[#1A0709] text-[0.82rem] sm:text-xs block mt-0.5 leading-relaxed">
                      4/598 Near Apollo Pharmacy Sarojini Naidu Road Coimbatore, Close to Siddhapudur, New Siddhapudur, Coimbatore
                    </span>
                  </div>
                </div>

                {/* Advisory Hours */}
                <div className="contact-detail-card p-3 rounded-lg bg-[#FAF6EE] border border-gold-border/40 flex items-center gap-3 sm:col-span-2">
                  <div className="w-9 h-9 rounded-full bg-[#1A0709] text-gold-light flex items-center justify-center shrink-0 shadow-sm">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-wider text-gold-antique uppercase font-bold block">
                      OFFICE HOURS
                    </span>
                    <span className="font-bold text-[#1A0709] text-[0.82rem] sm:text-xs block mt-0.5">
                      9:00 AM – 7:30 PM (Daily)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: SITE VISIT & PLOT ENQUIRY FORM */}
            <div id="enquiry-form-section" className="contact-form-box">
              <div className="mb-2.5 sm:mb-3">
                <span className="architectural-tag">PROPERTY &amp; SITE VISIT ENQUIRY</span>
                <h2 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.2rem, 1.8vw, 1.55rem)',
                  color: '#1A0709',
                  marginTop: '3px',
                  marginBottom: '2px',
                  fontWeight: 800
                }}>
                  SCHEDULE A SITE VISIT OR PLOT ENQUIRY
                </h2>
                <p style={{ color: '#521D24', fontSize: '0.8rem', lineHeight: '1.4', marginBottom: '8px' }}>
                  Fill out your details below. Our project engineers will connect within 2 hours with verified plot layouts and pricing.
                </p>
              </div>

              {errorMessage && (
                <div className="mb-2 p-2.5 bg-red-100 border border-red-300 text-red-800 rounded text-xs">
                  {errorMessage}
                </div>
              )}

              {submittedLead && (
                <div className="mb-2.5 p-3 bg-emerald-50 border border-emerald-400 text-emerald-900 rounded-md">
                  <div className="flex items-center gap-2 font-bold mb-1 text-sm">
                    <span className="text-base">✓</span> Enquiry Successfully Submitted!
                  </div>
                  <p className="text-xs leading-relaxed">
                    Thank you, <strong>{submittedLead.customerName}</strong>! Our project engineer will call you at <strong>{submittedLead.phone}</strong> shortly to confirm your site visit.
                  </p>
                </div>
              )}

              <form id="contact-form" onSubmit={handleSubmit}>
                {/* 2 & 2 Pair 1: Full Name & Phone Number */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-2 sm:mb-2.5">
                  <div className="form-group mb-0">
                    <label className="form-label">FULL NAME *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="e.g. Ramesh Kumar"
                      required
                    />
                  </div>

                  <div className="form-group mb-0">
                    <label className="form-label">PHONE NO *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      title="Please enter a 10-digit phone number"
                      placeholder="e.g. 9876543210"
                      required
                    />
                  </div>
                </div>

                {/* 2 & 2 Pair 2: Email & Preferred Location */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-2 sm:mb-2.5">
                  <div className="form-group mb-0">
                    <label className="form-label">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="e.g. ramesh@gmail.com"
                    />
                  </div>

                  <div className="form-group mb-0">
                    <label className="form-label">LOCATION *</label>
                    <select
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="form-select"
                      required
                    >
                      <option value="Kambalampatti">Kambalampatti Layout (64 Plots)</option>
                      <option value="Siruvani">Siruvani Layout (47 Plots)</option>
                      <option value="Kovilpalayam">Kovilpalayam Layout (32 Plots)</option>
                      <option value="All Locations">All 3 Locations (Kambalampatti, Siruvani, Kovilpalayam)</option>
                    </select>
                  </div>
                </div>

                {/* 2 & 2 Pair 3: Buying Purpose & Timeline */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-2 sm:mb-2.5">
                  <div className="form-group mb-0">
                    <label className="form-label">PURPOSE *</label>
                    <select
                      name="purpose"
                      value={formData.purpose}
                      onChange={handleChange}
                      className="form-select"
                      required
                    >
                      <option value="2 BHK Individual Villa">2 BHK Individual Villa</option>
                      <option value="3 BHK Luxury Villa">3 BHK Luxury Villa</option>
                      <option value="Duplex / Custom Villa">Duplex / Custom Villa</option>
                      <option value="Residential Plot Purchase">Residential Plot Purchase</option>
                      <option value="Investment & Land Appreciation">Investment &amp; Land Appreciation</option>
                    </select>
                  </div>

                  <div className="form-group mb-0">
                    <label className="form-label">TIMELINE *</label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="form-select"
                      required
                    >
                      <option value="Within 15 Days (Immediate)">Within 15 Days (Immediate)</option>
                      <option value="1 to 3 Months">1 to 3 Months</option>
                      <option value="3 to 6 Months">3 to 6 Months</option>
                      <option value="6+ Months / Planning">6+ Months / Planning</option>
                    </select>
                  </div>
                </div>

                {/* 2 & 2 Pair 4: Estimated Budget & Plot of Interest */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-2 sm:mb-2.5">
                  <div className="form-group mb-0">
                    <label className="form-label">BUDGET *</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="form-select"
                      required
                    >
                      <option value="Below ₹10 Lakhs">Below ₹10 Lakhs</option>
                      <option value="₹10 Lakhs - ₹25 Lakhs">₹10 Lakhs – ₹25 Lakhs</option>
                      <option value="₹25 Lakhs - ₹50 Lakhs">₹25 Lakhs – ₹50 Lakhs</option>
                      <option value="₹50 Lakhs - ₹75 Lakhs">₹50 Lakhs – ₹75 Lakhs</option>
                      <option value="₹75 Lakhs - ₹1 Crore">₹75 Lakhs – ₹1 Crore</option>
                      <option value="Above ₹1 Crore">Above ₹1 Crore</option>
                    </select>
                  </div>

                  <div className="form-group mb-0">
                    <label className="form-label">PLOT OF INTEREST</label>
                    <input
                      type="text"
                      name="plot"
                      value={formData.plot}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="e.g. Plot #14 (Kambalampatti / Siruvani / Kovilpalayam)"
                    />
                  </div>
                </div>

                {/* Additional Specifications / Notes */}
                <div className="form-group mb-2.5 sm:mb-3">
                  <label className="form-label">SPECIFICATIONS / NOTES</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    rows="2"
                    placeholder="Facing preferences (East/North), corner plot requirement, etc..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full justify-center text-center cursor-pointer disabled:opacity-50 py-2.5 sm:py-3"
                  style={{ width: '100%' }}
                >
                  {submitting ? 'PROCESSING ENQUIRY...' : 'SUBMIT ENQUIRY'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
