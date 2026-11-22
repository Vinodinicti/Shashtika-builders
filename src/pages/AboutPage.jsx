import React from 'react';

export default function AboutPage() {
  const stages = [
    {
      num: '01',
      tag: 'LEGAL AUDIT',
      title: '30-Year Title Search',
      img: '/Images/Shashtika_Process_1_Title.jpg',
      desc: 'Rigorous 30+ years parent deed & EC audit for 100% dispute-free ownership.',
    },
    {
      num: '02',
      tag: 'APPROVAL',
      title: 'DTCP Sanction & Design',
      img: '/Images/Shashtika_Process_2_DTCP.jpg',
      desc: 'Vastu-compliant layouts, 10% park gifting, and official DTCP approvals.',
    },
    {
      num: '03',
      tag: 'INFRASTRUCTURE',
      title: 'Tar Roads & Drainage',
      img: '/Images/Shashtika_Process_3_Infra.jpg',
      desc: 'Heavy-duty blacktop tar avenues with underground stormwater drainage.',
    },
    {
      num: '04',
      tag: 'UTILITIES',
      title: 'Power, Water & Security',
      img: '/Images/Shashtika_Process_4_Arch.jpg',
      desc: 'Dedicated transformer, solar streetlights, sweet water, and entrance arch.',
    },
    {
      num: '05',
      tag: 'HANDOVER',
      title: 'Demarcation & Patta',
      img: '/Images/Shashtika_Process_5_Handover.jpg',
      desc: 'Numbered corner stones, spot registration, and individual Patta transfer.',
    },
  ];

  return (
    <div className="about-page-container min-h-screen bg-[#F8F3EA] text-espresso-900 pb-10">
      
      {/* 1. HERO VIDEO SECTION (CLEAN VIDEO PLAYER WITH NO TEXT OVERLAY) */}
      <section className="about-hero-video-section">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05]"
          poster="/Images/Shashtika_Heritage_Story.jpg"
          aria-label="SHASHTIKA residential communities"
        >
          <source src="/Images/about-hero.mp4" type="video/mp4" />
        </video>
        <div className="about-hero-video-overlay" />
      </section>

      {/* 2. HERO CONTENT SECTION (LOCATED BELOW THE VIDEO WITH ANIMATIONS & WATERMARK) */}
      <section className="about-hero-content-section">
        {/* Moving Wave Golden Glow SHASHTIKA Watermark */}
        <div className="shashtika-wave-watermark select-none pointer-events-none">
          SHASHTIKA
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-[3] flex flex-col items-center justify-center text-center">
          <div className="architectural-tag mb-2" style={{ color: '#E5D2A6' }}>
            SHASHTIKA HERITAGE
          </div>

          <h1 className="about-hero-title">
            <span className="gold-glow-letters">25+ YEARS OF TRUST</span>
          </h1>

          <p className="font-body text-xs sm:text-sm lg:text-base text-[#D4C3A3] max-w-xl mx-auto leading-relaxed">
            Transforming raw land into structured, clear-title residential communities across Kambalampatti, Siruvani and Kovilpalayam.
          </p>
        </div>
      </section>

      {/* 2. OUR STORY & 25+ YEAR PROVENANCE */}
      <section id="our-story-section" className="py-8 sm:py-12 bg-[#FFFDF8] border-b border-gold-border/60 relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Story Image Frame */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-gold-primary/30 to-gold-antique/20 rounded-2xl filter blur-lg opacity-75 group-hover:opacity-100 transition duration-500" />
              <div className="relative border-2 border-gold-primary/80 p-2 sm:p-2.5 bg-[#FAF5EC] rounded-2xl shadow-xl overflow-hidden flex flex-col">
                <img
                  src="/Images/Shashtika_Heritage_Story.jpg"
                  alt="25+ Years SHASHTIKA Architectural Heritage"
                  className="w-full h-[220px] sm:h-[300px] lg:h-[320px] object-cover rounded-xl border border-gold-border/60 group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="story-heritage-badge mt-2.5 sm:mt-3 bg-white p-3 sm:p-3.5 rounded-xl border border-gold-primary/60 text-[#1A0709] shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-[9px] text-[#99793B] uppercase tracking-widest block font-bold">
                        FOUNDED IN 1999 • 25+ YEARS HERITAGE
                      </span>
                      <span className="font-heading text-xs sm:text-sm font-extrabold text-[#1A0709] tracking-wide">
                        KAMBALAMPATTI, SIRUVANI &amp; KOVILPALAYAM
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-[#1A0709] border border-gold-primary/50 text-gold-light font-mono text-[9.5px] font-bold flex-shrink-0 shadow-xs">
                      1999 STARTED
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Story Text & Milestones */}
            <div>
              <span className="architectural-tag">
                FOUNDED IN 1999 • 25+ YEARS PROVENANCE
              </span>

              <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl text-[#1A0709] mt-1.5 mb-2.5 leading-tight tracking-wide">
                OUR STORY &amp; HERITAGE
              </h2>

              <p className="font-body text-xs sm:text-[13px] text-[#3D141A] leading-relaxed mb-4">
                Founded in 1999 with unyielding commitment to legal excellence, <strong>SHASHTIKA</strong> has cultivated a 25+ year legacy of 100% title transparency, DTCP/RERA approvals, and master-planned civil infrastructure across Tamil Nadu. We believe every piece of land should serve as a secure financial foundation and a tranquil sanctuary for families.
              </p>

              {/* Milestone Timeline Cards */}
              <div className="space-y-2 mt-4">
                <div className="p-2.5 sm:p-3 rounded-lg bg-biscuit-100/70 border border-gold-border/40 hover:border-gold-primary hover:bg-biscuit-100 transition-all flex items-start gap-3 group">
                  <span className="px-2 py-0.5 rounded bg-[#1A0709] text-gold-light border border-gold-primary/30 font-mono text-[10.5px] font-extrabold tracking-wider mt-0.5 shadow-xs">
                    1999
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-xs sm:text-[13px] text-[#1A0709] tracking-wide group-hover:text-gold-dark transition-colors">
                      INCEPTION IN POLLACHI
                    </h4>
                    <p className="font-body text-[11px] sm:text-xs text-[#521D24] mt-0.5 leading-relaxed">
                      Pioneered premium residential plotted enclaves along Mahalingapuram Main Road with 100% clear parent deeds.
                    </p>
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 rounded-lg bg-biscuit-100/70 border border-gold-border/40 hover:border-gold-primary hover:bg-biscuit-100 transition-all flex items-start gap-3 group">
                  <span className="px-2 py-0.5 rounded bg-[#1A0709] text-gold-light border border-gold-primary/30 font-mono text-[10.5px] font-extrabold tracking-wider mt-0.5 shadow-xs">
                    2015
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-xs sm:text-[13px] text-[#1A0709] tracking-wide group-hover:text-gold-dark transition-colors">
                      EXPANSION TO COIMBATORE
                    </h4>
                    <p className="font-body text-[11px] sm:text-xs text-[#521D24] mt-0.5 leading-relaxed">
                      Launched landmark gated layouts in Kovaipudur, Eachanari Bypass, and Peelamedu highway corridors.
                    </p>
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 rounded-lg bg-biscuit-100/70 border border-gold-border/40 hover:border-gold-primary hover:bg-biscuit-100 transition-all flex items-start gap-3 group">
                  <span className="px-2 py-0.5 rounded bg-[#1A0709] text-gold-light border border-gold-primary/30 font-mono text-[10.5px] font-extrabold tracking-wider mt-0.5 shadow-xs">
                    2024
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-xs sm:text-[13px] text-[#1A0709] tracking-wide group-hover:text-gold-dark transition-colors">
                      SHASHTIKA INTEGRATED BRAND
                    </h4>
                    <p className="font-body text-[11px] sm:text-xs text-[#521D24] mt-0.5 leading-relaxed">
                      Unified plotted township development, bespoke villa construction, and commercial building under one cohesive luxury brand.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES (3 LUXURY CARDS WITH REALISTIC DIAGRAMMATIC ICONS & 3D ANIMATION) */}
      <section id="core-values-section" className="py-8 sm:py-12 bg-[#FAF5EB] border-b border-gold-border/60 relative overflow-hidden">
        {/* Subtle Ambient Background Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading text-[12vw] font-black text-gold-primary/[0.03] select-none pointer-events-none whitespace-nowrap">
          SHASHTIKA PILLARS
        </div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="architectural-tag">CORE ARCHITECTURAL PILLARS</span>
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl text-[#1A0709] mt-1.5 mb-2 tracking-wide">
              OUR CORE VALUES
            </h2>
            <p className="font-body text-xs sm:text-sm text-[#3D141A] leading-relaxed">
              The architectural, engineering, and legal benchmarks guiding every SHASHTIKA township.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Value 1: CLEAR TITLE GUARANTEE */}
            <div className="core-value-card group">
              {/* Image Frame with Blueprint Grid Overlay */}
              <div className="core-value-img-wrap">
                <img
                  src="/Images/Shashtika_Clear_Title.jpg"
                  alt="Clear Title Guarantee"
                />
                <div className="core-value-grid-overlay" />
                <span className="core-value-badge">
                  100% DTCP APPROVED
                </span>
              </div>

              {/* Realistic Diagrammatic Icon Medallion */}
              <div className="core-value-icon-medallion">
                <svg width="36" height="36" viewBox="0 0 52 52" fill="none" className="transition-transform duration-500 group-hover:scale-110">
                  <defs>
                    <linearGradient id="valGoldGrad1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#C6A15B" />
                      <stop offset="50%" stopColor="#E5D2A6" />
                      <stop offset="100%" stopColor="#8C6623" />
                    </linearGradient>
                  </defs>
                  {/* Architectural Parchment Deed with Folded Corner */}
                  <polygon points="9,9 37,9 45,17 45,45 9,45" stroke="url(#valGoldGrad1)" strokeWidth="1.3" fill="rgba(255, 253, 248, 0.95)" />
                  <polyline points="37,9 37,17 45,17" stroke="url(#valGoldGrad1)" strokeWidth="1.1" fill="rgba(229, 210, 166, 0.4)" />
                  {/* Drafting Margin Dashes */}
                  <rect x="12" y="12" width="28" height="29" stroke="#C6A15B" strokeWidth="0.65" strokeDasharray="2 1.5" fill="none" />
                  {/* Deed Technical Clauses */}
                  <line x1="15" y1="16" x2="33" y2="16" stroke="#A9823A" strokeWidth="1.1" strokeLinecap="round" />
                  <line x1="15" y1="20" x2="31" y2="20" stroke="#C6A15B" strokeWidth="0.8" strokeLinecap="round" />
                  <line x1="15" y1="24" x2="27" y2="24" stroke="#C6A15B" strokeWidth="0.8" strokeLinecap="round" />
                  <line x1="15" y1="28" x2="22" y2="28" stroke="#C6A15B" strokeWidth="0.8" strokeLinecap="round" />
                  {/* Embossed Royal Wax Seal Rosette */}
                  <circle cx="33" cy="33" r="8" fill="#1A0709" stroke="url(#valGoldGrad1)" strokeWidth="1.3" />
                  <circle cx="33" cy="33" r="6" stroke="#E5D2A6" strokeWidth="0.7" strokeDasharray="1.2 1.2" fill="none" />
                  {/* Verified DTCP Checkmark */}
                  <path d="M29.5 33l2.2 2.2 4.8-4.8" stroke="#E5D2A6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Twin Ribbon Tails */}
                  <path d="M30 40.5l-3 7 4.5-2 4.5 2-3-7" fill="#1A0709" stroke="url(#valGoldGrad1)" strokeWidth="0.9" strokeLinejoin="round" />
                  {/* Precision Drafting Ink Nib */}
                  <path d="M12 38 L24 26" stroke="#A9823A" strokeWidth="1.6" strokeLinecap="round" />
                  <polygon points="12,38 10,41 14,39" fill="#E5D2A6" stroke="#C6A15B" strokeWidth="0.7" />
                </svg>
              </div>

              {/* Card Body */}
              <div className="p-4 pt-2 sm:p-5 sm:pt-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[9px] tracking-[1.2px] text-gold-antique uppercase font-bold">
                      PILLAR 01 // LEGAL CERTAINTY
                    </span>
                    <span className="font-mono text-[9px] text-gold-dark font-extrabold">
                      01 / 03
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-[#1A0709] tracking-wide mb-1.5">
                    CLEAR TITLE GUARANTEE
                  </h3>
                  <p className="font-body text-[11px] sm:text-xs text-[#3D141A] leading-relaxed mb-3">
                    100% legal verification, comprehensive 30-year parent document searches, and official DTCP &amp; RERA approvals in hand prior to layout release.
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-white/80 border border-gold-border/70 text-[#1A0709] font-mono text-[10px] font-medium">30-Yr Deed Audit</span>
                    <span className="px-2 py-0.5 rounded bg-white/80 border border-gold-border/70 text-[#1A0709] font-mono text-[10px] font-medium">DTCP / RERA</span>
                    <span className="px-2 py-0.5 rounded bg-white/80 border border-gold-border/70 text-[#1A0709] font-mono text-[10px] font-medium">Zero Encumbrance</span>
                  </div>
                </div>

                {/* Animated Gold Ruler Accent */}
                <div className="core-value-ruler mt-3" />
              </div>
            </div>

            {/* Value 2: ENGINEERED ROADS */}
            <div className="core-value-card group">
              {/* Image Frame with Blueprint Grid Overlay */}
              <div className="core-value-img-wrap">
                <img
                  src="/Images/Shashtika_Engineered_Roads.jpg"
                  alt="Engineered Roads"
                />
                <div className="core-value-grid-overlay" />
                <span className="core-value-badge">
                  40FT INFRASTRUCTURE
                </span>
              </div>

              {/* Realistic Diagrammatic Icon Medallion */}
              <div className="core-value-icon-medallion">
                <svg width="36" height="36" viewBox="0 0 52 52" fill="none" className="transition-transform duration-500 group-hover:scale-110">
                  <defs>
                    <linearGradient id="valGoldGrad2" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#C6A15B" />
                      <stop offset="50%" stopColor="#E5D2A6" />
                      <stop offset="100%" stopColor="#8C6623" />
                    </linearGradient>
                  </defs>
                  {/* Top Dimension Ruler: |← 40 FT →| */}
                  <line x1="9" y1="7" x2="43" y2="7" stroke="url(#valGoldGrad2)" strokeWidth="0.9" />
                  <path d="M11 5.5l-2.5 1.5 2.5 1.5 M41 5.5l2.5 1.5-2.5 1.5" stroke="#C6A15B" strokeWidth="0.9" fill="none" />
                  <text x="26" y="5.2" fontFamily="'Space Mono', monospace" fontSize="4.8" fill="#1A0709" textAnchor="middle" fontWeight="bold">40 FT WIDTH</text>
                  {/* Receding Perspective Avenue to Horizon */}
                  <line x1="5" y1="12" x2="47" y2="12" stroke="#A9823A" strokeWidth="0.8" strokeDasharray="2 1.5" />
                  <line x1="11" y1="42" x2="26" y2="12" stroke="url(#valGoldGrad2)" strokeWidth="1.5" />
                  <line x1="41" y1="42" x2="26" y2="12" stroke="url(#valGoldGrad2)" strokeWidth="1.5" />
                  {/* Dashed Centerline Perspective */}
                  <line x1="26" y1="15" x2="26" y2="19" stroke="#E5D2A6" strokeWidth="0.9" />
                  <line x1="26" y1="23" x2="26" y2="28" stroke="#E5D2A6" strokeWidth="1.2" />
                  <line x1="26" y1="33" x2="26" y2="40" stroke="#E5D2A6" strokeWidth="1.6" />
                  {/* Asphalt Subgrade Cross-Section Layer */}
                  <rect x="7" y="42" width="38" height="6.5" rx="1" fill="#1A0709" stroke="url(#valGoldGrad2)" strokeWidth="1.1" />
                  <line x1="7" y1="45.5" x2="45" y2="45.5" stroke="#C6A15B" strokeWidth="0.6" strokeDasharray="2 1" />
                  {/* Stormwater Conduit Ring */}
                  <circle cx="37" cy="45.5" r="2" stroke="#E5D2A6" strokeWidth="0.8" fill="rgba(198, 161, 91, 0.35)" />
                  {/* Solar Luminaire Lamp Post */}
                  <line x1="12" y1="40" x2="12" y2="20" stroke="url(#valGoldGrad2)" strokeWidth="1.1" />
                  <path d="M12 20c0-2.5 3.5-2.5 4.5-0.5" stroke="url(#valGoldGrad2)" strokeWidth="0.9" fill="none" />
                  <circle cx="16.5" cy="20" r="1.3" fill="#E5D2A6" />
                  <line x1="14" y1="17.5" x2="19" y2="16.5" stroke="#C6A15B" strokeWidth="1.1" strokeLinecap="round" />
                </svg>
              </div>

              {/* Card Body */}
              <div className="p-4 pt-2 sm:p-5 sm:pt-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[9px] tracking-[1.2px] text-gold-antique uppercase font-bold">
                      PILLAR 02 // CIVIL ENGINEERING
                    </span>
                    <span className="font-mono text-[9px] text-gold-dark font-extrabold">
                      02 / 03
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-[#1A0709] tracking-wide mb-1.5">
                    ENGINEERED ROADS
                  </h3>
                  <p className="font-body text-[11px] sm:text-xs text-[#3D141A] leading-relaxed mb-3">
                    Wide multi-layered asphalt avenues, pre-cast concrete kerbstone drainage conduits, and heavy-duty street foundations designed for decades.
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-white/80 border border-gold-border/70 text-[#1A0709] font-mono text-[10px] font-medium">40FT &amp; 30FT Roads</span>
                    <span className="px-2 py-0.5 rounded bg-white/80 border border-gold-border/70 text-[#1A0709] font-mono text-[10px] font-medium">Stormwater Network</span>
                    <span className="px-2 py-0.5 rounded bg-white/80 border border-gold-border/70 text-[#1A0709] font-mono text-[10px] font-medium">Solar Streetlights</span>
                  </div>
                </div>

                {/* Animated Gold Ruler Accent */}
                <div className="core-value-ruler mt-3" />
              </div>
            </div>

            {/* Value 3: LEGACY APPRECIATION */}
            <div className="core-value-card group">
              {/* Image Frame with Blueprint Grid Overlay */}
              <div className="core-value-img-wrap">
                <img
                  src="/Images/Shashtika_Legacy_Appreciation.jpg"
                  alt="Legacy Appreciation"
                />
                <div className="core-value-grid-overlay" />
                <span className="core-value-badge">
                  HIGH ROI GROWTH
                </span>
              </div>

              {/* Realistic Diagrammatic Icon Medallion */}
              <div className="core-value-icon-medallion">
                <svg width="36" height="36" viewBox="0 0 52 52" fill="none" className="transition-transform duration-500 group-hover:scale-110">
                  <defs>
                    <linearGradient id="valGoldGrad3" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#C6A15B" />
                      <stop offset="50%" stopColor="#E5D2A6" />
                      <stop offset="100%" stopColor="#8C6623" />
                    </linearGradient>
                  </defs>
                  {/* Surveyor's Astrolabe Degree Ring */}
                  <circle cx="26" cy="26" r="22" stroke="#C6A15B" strokeWidth="0.65" strokeDasharray="1.5 2.5" fill="none" />
                  <line x1="26" y1="3" x2="26" y2="6.5" stroke="url(#valGoldGrad3)" strokeWidth="1.1" />
                  <line x1="49" y1="26" x2="45.5" y2="26" stroke="url(#valGoldGrad3)" strokeWidth="1.1" />
                  <line x1="26" y1="49" x2="26" y2="45.5" stroke="url(#valGoldGrad3)" strokeWidth="1.1" />
                  <line x1="3" y1="26" x2="6.5" y2="26" stroke="url(#valGoldGrad3)" strokeWidth="1.1" />
                  {/* Stepped 3D Equity Pedestals */}
                  <rect x="8" y="34" width="9" height="12" rx="1" fill="rgba(198, 161, 91, 0.18)" stroke="#A9823A" strokeWidth="0.8" />
                  <rect x="21.5" y="25" width="9" height="21" rx="1" fill="rgba(198, 161, 91, 0.32)" stroke="#C6A15B" strokeWidth="0.9" />
                  <rect x="35" y="15" width="9" height="31" rx="1" fill="#1A0709" stroke="url(#valGoldGrad3)" strokeWidth="1.2" />
                  {/* Classical Pitch-Roof Villa Estate Elevation */}
                  <polygon points="39.5,9.5 35.5,13.5 43.5,13.5" fill="#E5D2A6" stroke="url(#valGoldGrad3)" strokeWidth="0.8" />
                  <rect x="37" y="13.5" width="5" height="1.5" fill="#E5D2A6" />
                  {/* Compounding Exponential Growth Vector Arrow */}
                  <path d="M7 42 C 17 40, 27 30, 44 8" stroke="url(#valGoldGrad3)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                  <polygon points="44,8 39.5,9.5 42.5,12.5" fill="#1A0709" stroke="url(#valGoldGrad3)" strokeWidth="0.9" />
                  {/* High ROI Diamond Seal */}
                  <polygon points="26,22 28.5,25.5 26,29 23.5,25.5" fill="#E5D2A6" stroke="#A9823A" strokeWidth="0.8" />
                </svg>
              </div>

              {/* Card Body */}
              <div className="p-4 pt-2 sm:p-5 sm:pt-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[9px] tracking-[1.2px] text-gold-antique uppercase font-bold">
                      PILLAR 03 // VALUE CREATION
                    </span>
                    <span className="font-mono text-[9px] text-gold-dark font-extrabold">
                      03 / 03
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-[#1A0709] tracking-wide mb-1.5">
                    LEGACY APPRECIATION
                  </h3>
                  <p className="font-body text-[11px] sm:text-xs text-[#3D141A] leading-relaxed mb-3">
                    Strategic parcel acquisition strictly along high-growth industrial belts, national highways, and future residential expansion zones in Tamil Nadu.
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-white/80 border border-gold-border/70 text-[#1A0709] font-mono text-[10px] font-medium">Highway Corridors</span>
                    <span className="px-2 py-0.5 rounded bg-white/80 border border-gold-border/70 text-[#1A0709] font-mono text-[10px] font-medium">High ROI Growth</span>
                    <span className="px-2 py-0.5 rounded bg-white/80 border border-gold-border/70 text-[#1A0709] font-mono text-[10px] font-medium">Spot Registration</span>
                  </div>
                </div>

                {/* Animated Gold Ruler Accent */}
                <div className="core-value-ruler mt-3" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 5-STAGE DEVELOPMENT PROCESS */}
      <section id="process-section" className="py-8 sm:py-12 bg-[#FFFDF8] border-b border-gold-border/60">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="architectural-tag">ENGINEERING PRECISION</span>
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl text-espresso-950 mt-1.5 mb-2">
              OUR 5-STAGE DEVELOPMENT PROCESS
            </h2>
            <p className="font-body text-xs sm:text-sm text-espresso-700 leading-relaxed">
              From raw land to verified, fully-engineered residential communities in 5 transparent stages.
            </p>
          </div>

          {/* 5-Stage Modern Compact Grid */}
          <div className="process-stages-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 max-w-[1280px] mx-auto">
            {stages.map((stage) => (
              <div
                key={stage.num}
                className="stage-process-card bg-[#FAF5EB] border border-gold-border/70 rounded-xl overflow-hidden shadow-xs hover:border-gold-primary hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-28 sm:h-32 overflow-hidden bg-espresso-950">
                  <img
                    src={stage.img}
                    alt={stage.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-espresso-950/90 backdrop-blur-md border border-gold-primary text-gold-light font-mono font-bold text-[9.5px] flex items-center gap-1 shadow-xs">
                    STAGE {stage.num}
                  </span>
                </div>
                <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] font-bold tracking-[1.2px] text-gold-dark uppercase block mb-1">
                      {stage.tag}
                    </span>
                    <h3 className="font-heading font-extrabold text-xs sm:text-[13px] text-espresso-950 mb-1 leading-snug">
                      {stage.title}
                    </h3>
                    <p className="font-body text-[11px] text-espresso-800 leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="workflow-cta-banner mt-8 sm:mt-10 bg-gradient-to-r from-[#1A0709] via-[#2D0E12] to-[#1A0709] border border-gold-primary rounded-xl p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-5 shadow-xl">
            <div>
              <h4 className="font-heading font-extrabold text-base sm:text-lg text-cream mb-1">
                READY TO INVEST IN A CLEAR-TITLE PLOT?
              </h4>
              <p className="font-body text-[11px] sm:text-xs text-gold-light/80 max-w-xl">
                Explore 24 DTCP-approved plot layouts in Kambalampatti, Siruvani &amp; Kovilpalayam with interactive blueprint maps and instant booking details.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#plots"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gold-primary text-espresso-950 font-mono text-xs font-extrabold tracking-wider hover:bg-gold-light transition-all shadow-md flex-shrink-0 cursor-pointer"
              >
                <span>VIEW MASTER PLAN MAP</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
