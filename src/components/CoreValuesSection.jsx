import React from 'react';

export default function CoreValuesSection() {
  return (
    <section id="core-values-section" className="py-16 sm:py-24 bg-[#FAF5EB] border-b border-gold-border/60 relative overflow-hidden">
      {/* Subtle Ambient Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading text-[12vw] font-black text-gold-primary/[0.03] select-none pointer-events-none whitespace-nowrap">
        SHASHTIKA PILLARS
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="architectural-tag">CORE ARCHITECTURAL PILLARS</span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1A0709] mt-2 mb-3 tracking-wide">
            OUR CORE VALUES
          </h2>
          <p className="font-body text-xs sm:text-sm text-[#3D141A] leading-relaxed">
            The fundamental architectural, engineering, and legal benchmarks that guide every SHASHTIKA township development across Tamil Nadu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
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
            <div className="p-6 pt-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[10px] tracking-[1.5px] text-gold-antique uppercase font-bold">
                    PILLAR 01 // LEGAL CERTAINTY
                  </span>
                  <span className="font-mono text-[10px] text-gold-dark font-extrabold">
                    01 / 03
                  </span>
                </div>
                <h3 className="font-heading font-extrabold text-xl text-[#1A0709] tracking-wide mb-2">
                  CLEAR TITLE GUARANTEE
                </h3>
                <p className="font-body text-xs sm:text-[13px] text-[#3D141A] leading-relaxed mb-3">
                  Verified 30-year parent deeds with official DTCP &amp; RERA approvals.
                </p>

                {/* Technical Benchmark Tray */}
                <div className="core-value-spec-box">
                  <div className="core-value-spec-line">
                    <span className="text-gold-primary font-bold">✓</span>
                    <span>30-Year Deed &amp; EC Audit</span>
                  </div>
                  <div className="core-value-spec-line">
                    <span className="text-gold-primary font-bold">✓</span>
                    <span>DTCP &amp; RERA Approved</span>
                  </div>
                </div>
              </div>

              {/* Animated Gold Ruler Accent */}
              <div className="core-value-ruler" />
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
            <div className="p-6 pt-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[10px] tracking-[1.5px] text-gold-antique uppercase font-bold">
                    PILLAR 02 // CIVIL ENGINEERING
                  </span>
                  <span className="font-mono text-[10px] text-gold-dark font-extrabold">
                    02 / 03
                  </span>
                </div>
                <h3 className="font-heading font-extrabold text-xl text-[#1A0709] tracking-wide mb-2">
                  ENGINEERED ROADS
                </h3>
                <p className="font-body text-xs sm:text-[13px] text-[#3D141A] leading-relaxed mb-3">
                  Wide asphalt avenues, storm drains, and solar street lighting.
                </p>

                {/* Technical Benchmark Tray */}
                <div className="core-value-spec-box">
                  <div className="core-value-spec-line">
                    <span className="text-gold-primary font-bold">✓</span>
                    <span>40FT &amp; 30FT Asphalt Roads</span>
                  </div>
                  <div className="core-value-spec-line">
                    <span className="text-gold-primary font-bold">✓</span>
                    <span>Stormwater &amp; Solar Lights</span>
                  </div>
                </div>
              </div>

              {/* Animated Gold Ruler Accent */}
              <div className="core-value-ruler" />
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
            <div className="p-6 pt-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[10px] tracking-[1.5px] text-gold-antique uppercase font-bold">
                    PILLAR 03 // VALUE CREATION
                  </span>
                  <span className="font-mono text-[10px] text-gold-dark font-extrabold">
                    03 / 03
                  </span>
                </div>
                <h3 className="font-heading font-extrabold text-xl text-[#1A0709] tracking-wide mb-2">
                  LEGACY APPRECIATION
                </h3>
                <p className="font-body text-xs sm:text-[13px] text-[#3D141A] leading-relaxed mb-3">
                  Strategic plots along high-growth highways and expansion zones.
                </p>

                {/* Technical Benchmark Tray */}
                <div className="core-value-spec-box">
                  <div className="core-value-spec-line">
                    <span className="text-gold-primary font-bold">✓</span>
                    <span>Highway Corridor Growth</span>
                  </div>
                  <div className="core-value-spec-line">
                    <span className="text-gold-primary font-bold">✓</span>
                    <span>Spot Deed Registration</span>
                  </div>
                </div>
              </div>

              {/* Animated Gold Ruler Accent */}
              <div className="core-value-ruler" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
