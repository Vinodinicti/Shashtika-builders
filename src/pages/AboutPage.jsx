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
    <div className="about-page-container min-h-screen bg-white text-espresso-900 pb-10">
      
      {/* 1. HERO SECTION (CLEAN 100% VIEWPORT SCREEN FIT VIDEO/BG MATCHING HOME HERO) */}
      <section className="about-hero-section hero-100vh-section">
        {/* Edge-to-Edge Video or Fallback Image Background */}
        <div className="about-hero-full-media">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.04]"
            aria-label="SHASHTIKA residential communities"
          >
            <source src="/Images/about-hero.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="about-hero-video-overlay" />
      </section>

      {/* 2. OUR STORY & 26+ YEAR PROVENANCE */}
      <section id="our-story-section" className="py-8 sm:py-12 bg-white border-b border-[#852718]/25 relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Story Image Frame */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-[#852718]/15 to-[#C95A47]/15 rounded-2xl filter blur-lg opacity-75 group-hover:opacity-100 transition duration-500" />
              <div className="relative border-2 border-[#852718]/80 p-2 sm:p-2.5 bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col">
                <img
                  src="/Images/Shashtika_Heritage_Story.jpg"
                  alt="26+ Years SHASHTIKA Architectural Heritage"
                  className="w-full h-[220px] sm:h-[300px] lg:h-[320px] object-cover rounded-xl border border-[#852718]/30 group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="story-heritage-badge mt-2.5 sm:mt-3 bg-[#FAFAFA] p-3 sm:p-3.5 rounded-xl border border-[#852718]/40 text-[#1A0709] shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-[9px] text-[#852718] uppercase tracking-widest block font-bold">
                        FOUNDED IN 1999 • 26+ YEARS HERITAGE
                      </span>
                      <span className="font-heading text-xs sm:text-sm font-extrabold text-[#1A0709] tracking-wide">
                        KAMBALAMPATTI, SIRUVANI &amp; KOVILPALAYAM
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-[#852718] border border-[#C95A47]/50 text-white font-mono text-[9.5px] font-bold flex-shrink-0 shadow-xs">
                      1999 STARTED
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Story Text & Milestones */}
            <div>
              <span className="architectural-tag">
                FOUNDED IN 1999 • 26+ YEARS PROVENANCE
              </span>

              <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl text-[#1A0709] mt-1.5 mb-2.5 leading-tight tracking-wide">
                OUR STORY &amp; HERITAGE
              </h2>

              <p className="font-body text-xs sm:text-[13px] text-[#3D141A] leading-relaxed mb-4">
                Founded in 1999, <strong>SHASHTIKA</strong> delivers 26+ years of clear-title, DTCP &amp; RERA-approved layouts built for secure family living and lasting value.
              </p>

              {/* Milestone Timeline Cards */}
              <div className="space-y-2 mt-4">
                <div className="p-2.5 sm:p-3 rounded-lg bg-[#FAFAFA] border border-[#852718]/25 hover:border-[#852718] hover:bg-white transition-all flex items-start gap-3 group">
                  <span className="px-2 py-0.5 rounded bg-[#852718] text-white border border-[#C95A47]/40 font-mono text-[10.5px] font-extrabold tracking-wider mt-0.5 shadow-xs">
                    1999
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-xs sm:text-[13px] text-[#1A0709] tracking-wide group-hover:text-[#852718] transition-colors">
                      INCEPTION IN POLLACHI
                    </h4>
                    <p className="font-body text-[11px] sm:text-xs text-[#521D24] mt-0.5 leading-relaxed">
                      Pioneered premium residential plotted enclaves along Mahalingapuram Main Road with 100% clear parent deeds.
                    </p>
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 rounded-lg bg-[#FAFAFA] border border-[#852718]/25 hover:border-[#852718] hover:bg-white transition-all flex items-start gap-3 group">
                  <span className="px-2 py-0.5 rounded bg-[#852718] text-white border border-[#C95A47]/40 font-mono text-[10.5px] font-extrabold tracking-wider mt-0.5 shadow-xs">
                    2015
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-xs sm:text-[13px] text-[#1A0709] tracking-wide group-hover:text-[#852718] transition-colors">
                      EXPANSION TO COIMBATORE
                    </h4>
                    <p className="font-body text-[11px] sm:text-xs text-[#521D24] mt-0.5 leading-relaxed">
                      Launched landmark gated layouts in Kovaipudur, Eachanari Bypass, and Peelamedu highway corridors.
                    </p>
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 rounded-lg bg-[#FAFAFA] border border-[#852718]/25 hover:border-[#852718] hover:bg-white transition-all flex items-start gap-3 group">
                  <span className="px-2 py-0.5 rounded bg-[#852718] text-white border border-[#C95A47]/40 font-mono text-[10.5px] font-extrabold tracking-wider mt-0.5 shadow-xs">
                    2024
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-xs sm:text-[13px] text-[#1A0709] tracking-wide group-hover:text-[#852718] transition-colors">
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
      <section id="core-values-section" className="py-8 sm:py-12 bg-[#FAFAFA] border-b border-[#852718]/25 relative overflow-hidden">
        {/* Subtle Ambient Background Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading text-[12vw] font-black text-[#852718]/[0.03] select-none pointer-events-none whitespace-nowrap">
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

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <span className="font-mono text-[9px] tracking-[1.2px] text-[#852718] uppercase font-bold">
                      PILLAR 01 // LEGAL CERTAINTY
                    </span>
                    <span className="font-mono text-[9px] text-[#631B10] font-extrabold whitespace-nowrap flex-shrink-0">
                      01 / 03
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-[#1A0709] tracking-wide mb-1.5">
                    CLEAR TITLE GUARANTEE
                  </h3>
                  <p className="font-body text-[11px] sm:text-xs text-[#3D141A] leading-relaxed mb-3">
                    Verified 30-year parent deeds with official DTCP &amp; RERA approvals.
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-white border border-[#852718]/30 text-[#1A0709] font-mono text-[10px] font-medium">30-Yr Deed Audit</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-[#852718]/30 text-[#1A0709] font-mono text-[10px] font-medium">DTCP / RERA</span>
                  </div>
                </div>

                {/* Animated Red Ruler Accent */}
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

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <span className="font-mono text-[9px] tracking-[1.2px] text-[#852718] uppercase font-bold">
                      PILLAR 02 // CIVIL ENGINEERING
                    </span>
                    <span className="font-mono text-[9px] text-[#631B10] font-extrabold whitespace-nowrap flex-shrink-0">
                      02 / 03
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-[#1A0709] tracking-wide mb-1.5">
                    ENGINEERED ROADS
                  </h3>
                  <p className="font-body text-[11px] sm:text-xs text-[#3D141A] leading-relaxed mb-3">
                    Wide asphalt avenues, storm drains, and solar street lighting.
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-white border border-[#852718]/30 text-[#1A0709] font-mono text-[10px] font-medium">40FT &amp; 30FT Roads</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-[#852718]/30 text-[#1A0709] font-mono text-[10px] font-medium">Solar Streetlights</span>
                  </div>
                </div>

                {/* Animated Red Ruler Accent */}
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

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <span className="font-mono text-[9px] tracking-[1.2px] text-[#852718] uppercase font-bold">
                      PILLAR 03 // VALUE CREATION
                    </span>
                    <span className="font-mono text-[9px] text-[#631B10] font-extrabold whitespace-nowrap flex-shrink-0">
                      03 / 03
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-[#1A0709] tracking-wide mb-1.5">
                    LEGACY APPRECIATION
                  </h3>
                  <p className="font-body text-[11px] sm:text-xs text-[#3D141A] leading-relaxed mb-3">
                    Strategic plots along high-growth highways and expansion zones.
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-white border border-[#852718]/30 text-[#1A0709] font-mono text-[10px] font-medium">Highway Corridors</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-[#852718]/30 text-[#1A0709] font-mono text-[10px] font-medium">Spot Registration</span>
                  </div>
                </div>

                {/* Animated Red Ruler Accent */}
                <div className="core-value-ruler mt-3" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 5-STAGE DEVELOPMENT PROCESS */}
      <section id="process-section" className="py-8 sm:py-12 bg-white border-b border-[#852718]/25">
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
                className="stage-process-card bg-[#FCFCFC] border border-[#852718]/30 rounded-xl overflow-hidden shadow-xs hover:border-[#852718] hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-28 sm:h-32 overflow-hidden bg-espresso-950">
                  <img
                    src={stage.img}
                    alt={stage.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#852718]/95 backdrop-blur-md border border-white/80 text-white font-mono font-bold text-[9.5px] flex items-center gap-1 shadow-xs">
                    STAGE {stage.num}
                  </span>
                </div>
                <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] font-bold tracking-[1.2px] text-[#852718] uppercase block mb-1">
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
          <div className="workflow-cta-banner mt-8 sm:mt-10 bg-white border-2 border-[#852718]/40 rounded-xl p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-5 shadow-md">
            <div>
              <h4 className="font-heading font-extrabold text-base sm:text-lg text-[#1A0709] mb-1">
                READY TO INVEST IN A CLEAR-TITLE PLOT?
              </h4>
              <p className="font-body text-[11px] sm:text-xs text-espresso-700 max-w-xl">
                Explore 24 DTCP-approved plot layouts in Kambalampatti, Siruvani &amp; Kovilpalayam with interactive blueprint maps and instant booking details.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#plots"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#852718] text-white font-mono text-xs font-extrabold tracking-wider hover:bg-[#631B10] transition-all shadow-md flex-shrink-0 cursor-pointer"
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
