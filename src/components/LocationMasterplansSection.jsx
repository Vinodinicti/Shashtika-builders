import React, { useState, useEffect, useMemo } from 'react';
import { LOCATION_MASTERPLANS } from '../data/homeData';
import { PROJECT_METADATA, PLOTS_DATA } from '../data/plotsKambalapattiData';
import { KOVILPALAYAM_METADATA, KOVILPALAYAM_PLOTS_DATA } from '../data/plotsKovilpalayamData';
import { SIRUVANI_METADATA, SIRUVANI_PLOTS_DATA } from '../data/plotsSiruvaniData';
import KovilpalayamBlueprintSVG from './KovilpalayamBlueprintSVG';
import SiruvaniBlueprintSVG from './SiruvaniBlueprintSVG';

// Coordinates mapper for all 64 plots matching official blueprint
const getPlotCoordinates = (num) => {
  // Block 1: Top-Left (Plots 13..07 top row, 14..20 bottom row)
  if (num >= 7 && num <= 13) {
    const idx = 13 - num; // 13 is 0, 7 is 6
    return { x: 85 + idx * 62.857, y: 190, w: 62.86, h: 75 };
  }
  if (num >= 14 && num <= 20) {
    const idx = num - 14; // 14 is 0, 20 is 6
    return { x: 85 + idx * 62.857, y: 265, w: 62.86, h: 75 };
  }

  // Block 2: Top-Right (Plots 06..01 top row, 21..26 bottom row)
  if (num >= 1 && num <= 6) {
    const idx = 6 - num; // 6 is 0, 1 is 5
    return { x: 585 + idx * 68, y: 190, w: 68, h: 75 };
  }
  if (num >= 21 && num <= 26) {
    const idx = num - 21; // 21 is 0, 26 is 5
    return { x: 585 + idx * 68, y: 265, w: 68, h: 75 };
  }

  // Block 3: Middle-Left (Plots 39..33 top row, 40..46 bottom row)
  if (num >= 33 && num <= 39) {
    const idx = 39 - num; // 39 is 0, 33 is 6
    return { x: 85 + idx * 62.857, y: 384, w: 62.86, h: 76 };
  }
  if (num >= 40 && num <= 46) {
    const idx = num - 40; // 40 is 0, 46 is 6
    return { x: 85 + idx * 62.857, y: 460, w: 62.86, h: 76 };
  }

  // Block 4: Middle-Right (Plots 32..27 top row, 47..51 bottom row + Park/EB)
  if (num >= 27 && num <= 32) {
    const idx = 32 - num; // 32 is 0, 27 is 5
    return { x: 585 + idx * 68, y: 384, w: 68, h: 76 };
  }
  if (num >= 47 && num <= 51) {
    const idx = num - 47; // 47 is 0, 51 is 4
    return { x: 585 + idx * 60, y: 460, w: 60, h: 76 };
  }

  // Block 5: Bottom-Left (Plots 64..58 single deep row)
  if (num >= 58 && num <= 64) {
    if (num === 64) {
      return { x: 75, y: 586, w: 75, h: 114 };
    }
    const idx = 63 - num; // 63 is 0, 58 is 5
    return { x: 150 + idx * 62.5, y: 586, w: 62.5, h: 114 };
  }

  // Block 6: Bottom-Right (Plots 57..52 single deep row)
  if (num >= 52 && num <= 57) {
    const idx = 57 - num; // 57 is 0, 52 is 5
    return { x: 585 + idx * 68, y: 586, w: 68, h: 114 };
  }

  return { x: 0, y: 0, w: 60, h: 60 };
};

const getStatusColor = (status) => {
  switch (status) {
    case 'AVAILABLE':
      return {
        fill: '#1D4D27',
        stroke: '#C6A15B',
        text: '#FFFFFF',
        badgeClass: 'bg-[#1D4D27] text-white'
      };
    case 'PRE-BOOKED':
      return {
        fill: '#C99E5B',
        stroke: '#8C6F34',
        text: '#1A0709',
        badgeClass: 'bg-[#C99E5B] text-espresso-950'
      };
    case 'SOLD':
      return {
        fill: '#A63826',
        stroke: '#6E2012',
        text: '#FFFFFF',
        badgeClass: 'bg-[#A63826] text-white'
      };
    default:
      return {
        fill: '#E0DACB',
        stroke: '#B5AC98',
        text: '#1A0709',
        badgeClass: 'bg-biscuit-300 text-espresso-950'
      };
  }
};

export default function LocationMasterplansSection() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [zoomLevel, setZoomLevel] = useState(1);

  // 3 Primary Work Locations: Kambalampatti, Kovilpalayam, Siruvani
  const locationKeys = ['kambalampatti', 'kovilpalayam', 'siruvani'];
  const activePlan = selectedCity ? LOCATION_MASTERPLANS[selectedCity] : null;

  // Synchronize live plot stats with PlotsPage & localStorage
  const [plotsInventory, setPlotsInventory] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('shashtika_plots_inventory');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {}
      }
    }
    return PLOTS_DATA;
  });

  const [kovilpalayamInventory, setKovilpalayamInventory] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('shashtika_plots_inventory_kovilpalayam');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {}
      }
    }
    return KOVILPALAYAM_PLOTS_DATA;
  });

  const [siruvaniInventory, setSiruvaniInventory] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('shashtika_plots_inventory_siruvani');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {}
      }
    }
    return SIRUVANI_PLOTS_DATA;
  });

  useEffect(() => {
    const handleSync = () => {
      const savedKambal = localStorage.getItem('shashtika_plots_inventory');
      if (savedKambal) {
        try {
          setPlotsInventory(JSON.parse(savedKambal));
        } catch (e) {}
      }
      const savedKovil = localStorage.getItem('shashtika_plots_inventory_kovilpalayam');
      if (savedKovil) {
        try {
          setKovilpalayamInventory(JSON.parse(savedKovil));
        } catch (e) {}
      }
      const savedSiru = localStorage.getItem('shashtika_plots_inventory_siruvani');
      if (savedSiru) {
        try {
          setSiruvaniInventory(JSON.parse(savedSiru));
        } catch (e) {}
      }
    };
    window.addEventListener('shashtika_plot_updated', handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener('shashtika_plot_updated', handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const currentMetadata = useMemo(() => {
    if (selectedCity === 'kambalampatti') return PROJECT_METADATA;
    if (selectedCity === 'kovilpalayam') return KOVILPALAYAM_METADATA;
    if (selectedCity === 'siruvani') return SIRUVANI_METADATA;
    return null;
  }, [selectedCity]);

  const currentPlots = useMemo(() => {
    if (selectedCity === 'kambalampatti') return plotsInventory;
    if (selectedCity === 'kovilpalayam') return kovilpalayamInventory;
    if (selectedCity === 'siruvani') return siruvaniInventory;
    return [];
  }, [selectedCity, plotsInventory, kovilpalayamInventory, siruvaniInventory]);

  const activeStats = useMemo(() => {
    const total = currentPlots.length;
    const available = currentPlots.filter((p) => p.status === 'AVAILABLE').length;
    const prebooked = currentPlots.filter((p) => p.status === 'PRE-BOOKED').length;
    const sold = currentPlots.filter((p) => p.status === 'SOLD').length;
    return { total, available, prebooked, sold };
  }, [currentPlots]);

  // WhatsApp enquiry handler
  const openWhatsApp = (plot) => {
    const text = encodeURIComponent(
      `Hello SHASHTIKA Plot Developers,\n\nI am interested in DTCP Approved Plot ${plot.number} (${plot.sqft} Sq.Ft / ${plot.cent} Cents ${plot.remSqft > 0 ? `${plot.remSqft} Sq.Ft` : ''}) at ${currentMetadata?.name || 'SHASHTIKA Layout'}.\n\nApproval No: ${currentMetadata?.approvalNo || ''}\nSurvey No: ${currentMetadata?.sfNumbers || ''}\nFacing: ${plot.facing || 'North/East'}\nRoad: ${plot.road || 'Layout Road'}\n\nPlease share booking assistance and site visit schedule.`
    );
    window.open(`https://wa.me/919363599754?text=${text}`, '_blank');
  };

  const closeModal = () => {
    setSelectedCity(null);
    setSelectedPlot(null);
    setSelectedFilter('ALL');
    setZoomLevel(1);
  };

  return (
    <section id="location-masterplans-section" className="pt-7 pb-12 sm:pt-8 sm:pb-14 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="location-section-header text-center max-w-2xl mx-auto mb-8 sm:mb-9">
          <span className="architectural-tag">TAMILNADU REGIONAL CORRIDORS</span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1A0709] mt-2 mb-3 tracking-wide uppercase">
            REGIONAL LOCATION MASTER PLANS
          </h2>
          <p className="location-section-subtitle font-body text-xs sm:text-sm text-espresso-700 leading-relaxed">
            Select any of our 3 prime location corridors below to open the corresponding layout masterplan blueprint, plot dimensions, live availability, and full summary details in a popup inspector.
          </p>
        </div>

        {/* 3 Location Cards Grid: Kambalampatti, Kovilpalayam, Siruvani */}
        <div className="location-cards-grid">
          {locationKeys.map((key) => {
            const item = LOCATION_MASTERPLANS[key];
            if (!item) return null;
            const imgSrc =
              item.cardImg ||
              (key === 'kambalampatti'
                ? '/Images/Kambalampatti_Realistic_Plots.jpg'
                : key === 'kovilpalayam'
                ? '/Images/Kovilpalayam_Realistic_Plots.jpg'
                : '/Images/Siruvani_Realistic_Plots.jpg');

            return (
              <div
                key={key}
                onClick={() => setSelectedCity(key)}
                className="location-card"
              >
                {/* Animated Moving Light Blob (Bouncing Glow Beam) */}
                <div className="location-card-blob" />

                {/* Card Image Wrap - Clean unobstructed realistic plots view */}
                <div className="location-card-img-wrap">
                  <img
                    src={imgSrc}
                    alt={item.title}
                  />
                </div>

                {/* Card Body */}
                <div className="location-card-body">
                  <div>
                    <span className="architectural-tag text-gold">
                      {(item.title || '').replace(/^SHASHTIKA\s+/i, '')}
                    </span>
                    <h3 className="location-card-title">
                      {item.city}
                    </h3>
                    <p className="location-card-desc">
                      {item.desc}
                    </p>
                  </div>

                  <div>
                    {/* Specs Row */}
                    <div className="location-card-specs-row">
                      <div className="location-spec-col-road">
                        <span className="location-spec-lbl">ROAD WIDTHS</span>
                        <strong className="location-spec-val">
                          {item.roadWidths}
                        </strong>
                      </div>
                      <div className="location-spec-col-price">
                        <span className="location-spec-lbl">TOTAL PLOTS</span>
                        <strong className="location-spec-val text-gold">
                          {item.totalPlots}
                        </strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline-olive btn-sm location-card-btn"
                    >
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dynamic Location Masterplan Popup Modal */}
      {activePlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-espresso-950/80 backdrop-blur-sm transition-opacity"
            onClick={closeModal}
          />

          {/* Modal Container */}
          <div className="location-masterplan-modal relative w-full max-w-5xl bg-[#FFFDFB] rounded-2xl border-2 border-[#852718] shadow-2xl p-4 sm:p-7 z-10 max-h-[92vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={closeModal}
              aria-label="Close Modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#852718]/45 flex items-center justify-center text-[#852718] hover:bg-[#852718] hover:text-white transition-colors text-xl cursor-pointer z-20"
            >
              &times;
            </button>

            {/* UNIFIED INTERACTIVE BLUEPRINT VIEW FOR ALL 3 LOCATIONS */}
            <div>
              {/* Header */}
              <div className="mb-4 pr-10 border-b border-[#852718]/25 pb-3">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="architectural-tag text-[#852718]">
                    {selectedCity === 'kambalampatti'
                      ? 'KAMBALAMPATTI'
                      : selectedCity === 'kovilpalayam'
                      ? 'KOVILPALAYAM'
                      : 'SIRUVANI'}{' '}
                    — {(currentMetadata?.shortName || currentMetadata?.name || activePlan?.title || '').toUpperCase()}
                  </span>
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-[#1D4D27]/15 text-[#1D4D27] border border-[#1D4D27]/30">
                    {currentMetadata?.approvalNo || activePlan?.approval}
                  </span>
                </div>
                <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#1A0709]">
                  {currentMetadata?.tamilTitle || activePlan?.title}
                </h2>
                <p className="font-mono text-xs text-espresso-700 mt-1">
                  <strong className="text-espresso-950">{currentMetadata?.sfNumbers || activePlan?.city}</strong> • {currentMetadata?.location || activePlan?.subtitle}
                </p>
              </div>

              {/* Availability Filter Chips */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setSelectedFilter('ALL')}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                    selectedFilter === 'ALL'
                      ? 'bg-[#852718] text-white shadow-sm'
                      : 'bg-[#FDF7F6] text-espresso-800 hover:bg-[#F7E9E6] border border-[#852718]/35'
                  }`}
                >
                  ALL ({activeStats.total})
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedFilter('AVAILABLE')}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    selectedFilter === 'AVAILABLE'
                      ? 'bg-[#1D4D27] text-white shadow-sm'
                      : 'bg-emerald-50 text-[#1D4D27] hover:bg-emerald-100 border border-emerald-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#1D4D27]" />
                  AVAILABLE: {activeStats.available}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedFilter('PRE-BOOKED')}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    selectedFilter === 'PRE-BOOKED'
                      ? 'bg-[#C99E5B] text-espresso-950 shadow-sm'
                      : 'bg-amber-50 text-[#9C7230] hover:bg-amber-100 border border-amber-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#C99E5B]" />
                  PRE-BOOKED: {activeStats.prebooked}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedFilter('SOLD')}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    selectedFilter === 'SOLD'
                      ? 'bg-[#A63826] text-white shadow-sm'
                      : 'bg-rose-50 text-[#A63826] hover:bg-rose-100 border border-rose-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#A63826]" />
                  SOLD: {activeStats.sold}
                </button>

                {/* Zoom Controls */}
                <div className="ml-auto hidden sm:flex items-center gap-1 bg-[#FDF7F6] rounded border border-[#852718]/40 px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.15))}
                    className="px-1.5 font-mono font-bold text-sm text-espresso-900 hover:text-[#852718] cursor-pointer"
                    title="Zoom Out"
                  >
                    -
                  </button>
                  <span className="font-mono text-xs text-espresso-700 px-1">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.min(1.8, z + 0.15))}
                    className="px-1.5 font-mono font-bold text-sm text-espresso-900 hover:text-[#852718] cursor-pointer"
                    title="Zoom In"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomLevel(1)}
                    className="text-[10px] font-mono font-bold text-[#852718] hover:underline ml-1 cursor-pointer"
                  >
                    RESET
                  </button>
                </div>
              </div>

              {/* Interactive SVG Masterplan Blueprint Canvas */}
              <div className="location-modal-svg-wrap relative bg-[#FFFCFB] border border-[#852718]/40 rounded-xl p-2 sm:p-4 overflow-auto flex justify-center items-center shadow-inner min-h-[240px] sm:min-h-[420px] max-h-[580px]">
                <div
                  className="w-full flex justify-center transition-transform duration-200"
                  style={{
                    transform: zoomLevel !== 1 ? `scale(${zoomLevel})` : undefined,
                    transformOrigin: 'top center',
                    minWidth: zoomLevel > 1 ? `${zoomLevel * 100}%` : '100%'
                  }}
                >
                  {selectedCity === 'kambalampatti' ? (
                    <svg
                      viewBox="0 0 1180 810"
                      className="w-full max-w-[1100px] h-auto select-none block"
                      style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.06))' }}
                    >
                      <defs>
                        <filter id="loc-plot-shadow" x="-5%" y="-5%" width="110%" height="110%">
                          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.18" />
                        </filter>
                        <filter id="loc-selected-glow" x="-15%" y="-15%" width="130%" height="130%">
                          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#FFE082" floodOpacity="1" />
                        </filter>
                        <marker id="loc-arrow-black" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1A0709" />
                        </marker>
                      </defs>

                      {/* Blueprint Outer Frame Lines */}
                      <rect x="12" y="12" width="1156" height="786" fill="none" stroke="#1A0709" strokeWidth="2.5" />
                      <rect x="18" y="18" width="1144" height="774" fill="none" stroke="#1A0709" strokeWidth="1" />

                      {/* Top Header Title */}
                      <text x="35" y="32" fontFamily="sans-serif" fontSize="13" fontWeight="900" fill="#1A0709" letterSpacing="0.3">
                        LAYOUT PLAN SHOWING THE PROPOSED LAYOUT OF HOUSE SITES IN S.F.NO-209/1, 222/1A1 &amp; 222/2A1B1 AT KAMBALAPATTI VILLAGE
                      </text>

                      {/* North Arrow Compass */}
                      <g transform="translate(1045, 25)">
                        <circle cx="20" cy="20" r="16" fill="none" stroke="#1A0709" strokeWidth="1.2" />
                        <polygon points="20,4 24,20 20,16 16,20" fill="#1A0709" />
                        <polygon points="20,36 24,20 20,24 16,20" fill="#888888" />
                        <polygon points="4,20 20,24 16,20 20,16" fill="#CCCCCC" />
                        <polygon points="36,20 20,24 24,20 20,16" fill="#CCCCCC" />
                        <text x="20" y="-3" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#1A0709">N</text>
                      </g>

                      {/* Electrical Line Notice */}
                      <g>
                        <text x="260" y="65" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1A0709" fontFamily="sans-serif">
                          மனுதாரர் சொந்த செலவில் மாற்றியமைக்கப்பட வேண்டிய
                        </text>
                        <text x="260" y="79" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1A0709" fontFamily="sans-serif">
                          குறைந்த அழுத்த மின்கம்பி பாதை
                        </text>
                        <path
                          d="M 85,190 Q 180,95 240,110"
                          fill="none"
                          stroke="#1A0709"
                          strokeWidth="1.6"
                          strokeDasharray="5 3"
                          markerEnd="url(#loc-arrow-black)"
                        />
                      </g>

                      {/* Complete Unified Yellow Panchayat Road Network (Reduced Breadth ~55px, Flush with Plots, Zero Overlap) */}
                      <polygon
                        points="24,750 24,135 525,135 525,70 585,70 585,135 975,145 1085,90 1112,118 1025,175 993,205 857,190 585,190 585,180 525,180 525,190 85,190 85,586 75,586 75,700 75,750"
                        fill="#F2DC6D"
                        stroke="#8B6D1B"
                        strokeWidth="1.6"
                      />

                      {/* Red Site Boundary Line along Yellow Road */}
                      <path
                        d="M 85,750 L 75,750 L 75,586 L 85,586 L 85,190 L 525,190 M 585,190 L 857,190 L 993,205"
                        fill="none"
                        stroke="#D32F2F"
                        strokeWidth="2.2"
                      />

                      {/* West Road Text - Directly on Yellow (No White BG) */}
                      <text
                        x="48"
                        y="380"
                        textAnchor="middle"
                        transform="rotate(-90, 48, 380)"
                        fontSize="11"
                        fontWeight="bold"
                        fill="#1A0709"
                        fontFamily="sans-serif"
                        letterSpacing="0.8"
                      >
                        நிலையிலுள்ள 12.00 மீ அகல பஞ்சாயத்து தார் சாலை
                      </text>
                      {/* Anaimalai Direction Arrow - Directly on Yellow (No White BG) */}
                      <text
                        x="48"
                        y="655"
                        textAnchor="middle"
                        transform="rotate(-90, 48, 655)"
                        fontSize="11"
                        fontWeight="bold"
                        fill="#1A0709"
                        fontFamily="sans-serif"
                      >
                        ஆனைமலை
                      </text>
                      <line x1="48" y1="675" x2="48" y2="735" stroke="#1A0709" strokeWidth="2.2" markerEnd="url(#loc-arrow-black)" />

                      {/* Survey 207 label near west road (non-overlapping) */}
                      <text
                        x="72"
                        y="460"
                        textAnchor="middle"
                        transform="rotate(-90, 72, 460)"
                        fontSize="9.5"
                        fontWeight="bold"
                        fill="#1A0709"
                        fontFamily="sans-serif"
                      >
                        க.ச.எண்.207
                      </text>

                      {/* Arm to Thondamuthur (Upwards) with direction arrow and survey number - Safely below title */}
                      <text
                        x="546"
                        y="102"
                        textAnchor="middle"
                        transform="rotate(-90, 546, 102)"
                        fontSize="10"
                        fontWeight="bold"
                        fill="#1A0709"
                        fontFamily="sans-serif"
                      >
                        தொண்டாமுத்தூர்
                      </text>
                      <line x1="546" y1="80" x2="546" y2="68" stroke="#1A0709" strokeWidth="2" markerEnd="url(#loc-arrow-black)" />
                      <text
                        x="568"
                        y="102"
                        textAnchor="middle"
                        transform="rotate(-90, 568, 102)"
                        fontSize="9"
                        fontWeight="bold"
                        fill="#1A0709"
                        fontFamily="sans-serif"
                      >
                        க.ச.எண்.184
                      </text>

                      {/* Text along Top Panchayat Road - Directly on Yellow with clean vertical spacing */}
                      <text
                        x="305"
                        y="156"
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="bold"
                        fill="#1A0709"
                        fontFamily="sans-serif"
                      >
                        நிலையிலுள்ள 12.00 மீ அகல பஞ்சாயத்து தார் சாலை
                      </text>
                      <text
                        x="305"
                        y="171"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="bold"
                        fill="#1A0709"
                        fontFamily="sans-serif"
                      >
                        க.ச.எண்.208
                      </text>

                      {/* Arm to Kodangipalayam (Angled Top-Right) inside road corridor - Directly on Yellow */}
                      <g transform="translate(995, 155) rotate(-26)">
                        <text
                          x="0"
                          y="0"
                          fontSize="10.5"
                          fontWeight="bold"
                          fill="#1A0709"
                          fontFamily="sans-serif"
                        >
                          கோடங்கிபாளையம்
                        </text>
                        <line x1="92" y1="-3.5" x2="116" y2="-3.5" stroke="#1A0709" strokeWidth="2" markerEnd="url(#loc-arrow-black)" />
                      </g>

                      {/* Proposed Central 10.00m Avenue Road */}
                      <rect x="525" y="180" width="60" height="535" fill="#543D2B" stroke="#8B6D1B" strokeWidth="1.2" />
                      <text x="555" y="450" textAnchor="middle" transform="rotate(90, 555, 450)" fontSize="10.5" fontWeight="bold" fill="#FDF8EE" fontFamily="sans-serif" letterSpacing="1.2">
                        உத்தேச 10.00 மீ மனைப்பிரிவு சாலை
                      </text>

                      {/* Upper 7.20m Cross Road */}
                      <rect x="80" y="340" width="925" height="44" fill="#543D2B" stroke="#8B6D1B" strokeWidth="1.2" />
                      <text x="305" y="366" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FDF8EE" fontFamily="sans-serif">
                        உத்தேச 7.20 மீ மனைப்பிரிவு சாலை
                      </text>
                      <text x="760" y="366" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FDF8EE" fontFamily="sans-serif">
                        உத்தேச 7.20 மீ மனைப்பிரிவு சாலை
                      </text>

                      {/* Lower 9.00m Cross Road */}
                      <rect x="75" y="536" width="930" height="50" fill="#543D2B" stroke="#8B6D1B" strokeWidth="1.2" />
                      <text x="280" y="565" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FDF8EE" fontFamily="sans-serif">
                        உத்தேச 9.00 மீ மனைப்பிரிவு சாலை
                      </text>
                      <text x="760" y="565" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FDF8EE" fontFamily="sans-serif">
                        உத்தேச 9.00 மீ மனைப்பிரிவு சாலை
                      </text>

                      {/* Public Purpose Amenities: Park & EB */}
                      <rect x="885" y="460" width="56" height="76" fill="#7E57C2" stroke="#5E35B1" strokeWidth="1.2" rx="1" />
                      <text x="913" y="493" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#FFFFFF" fontFamily="sans-serif">
                        பொது
                      </text>
                      <text x="913" y="507" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#FFFFFF" fontFamily="sans-serif">
                        உபயோகம்
                      </text>

                      <rect x="941" y="460" width="52" height="76" fill="#2E7D32" stroke="#1B5E20" strokeWidth="1.2" rx="1" />
                      <text x="967" y="493" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#FFFFFF" fontFamily="sans-serif">
                        EB
                      </text>
                      <text x="967" y="507" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#A7F3D0" fontFamily="sans-serif">
                        TANGEDCO
                      </text>

                      {/* Red Boundary Dimensions */}
                      <g fill="#D32F2F" fontFamily="monospace" fontWeight="bold" fontSize="9.5">
                        <text x="300" y="184">113.6</text>
                        <text x="78" y="325" transform="rotate(-90, 78, 325)">81.0</text>
                        <text x="1005" y="450" transform="rotate(90, 1005, 450)">60.4</text>
                        <text x="300" y="718" fontSize="10.5">123.4</text>
                        <text x="800" y="718" fontSize="10.5">10.8</text>
                      </g>

                      {/* Render All 64 Plots */}
                      {plotsInventory.map((plot) => {
                        const coords = getPlotCoordinates(plot.number);
                        const colors = getStatusColor(plot.status);
                        const isSelected = selectedPlot?.number === plot.number;
                        const isDimmed = selectedFilter !== 'ALL' && plot.status !== selectedFilter;

                        return (
                          <g
                            key={plot.number}
                            onClick={() => setSelectedPlot(plot)}
                            className="cursor-pointer transition-transform duration-150"
                            style={{
                              opacity: isDimmed ? 0.25 : 1,
                              transformOrigin: `${coords.x + coords.w / 2}px ${coords.y + coords.h / 2}px`
                            }}
                          >
                            <rect
                              x={coords.x}
                              y={coords.y}
                              width={coords.w}
                              height={coords.h}
                              fill={colors.fill}
                              stroke={isSelected ? '#FFE082' : colors.stroke}
                              strokeWidth={isSelected ? '3.5' : '1.2'}
                              rx="2"
                              filter={isSelected ? 'url(#loc-selected-glow)' : 'url(#loc-plot-shadow)'}
                            />
                            <text
                              x={coords.x + coords.w / 2}
                              y={coords.y + coords.h / 2 - 4}
                              fill={colors.text}
                              fontSize={coords.w < 62 ? '13.5' : '14.5'}
                              fontFamily="monospace"
                              fontWeight="900"
                              textAnchor="middle"
                            >
                              {String(plot.number).padStart(2, '0')}
                            </text>
                            <text
                              x={coords.x + coords.w / 2}
                              y={coords.y + coords.h / 2 + 10}
                              fill={colors.text}
                              opacity="0.95"
                              fontSize={coords.w < 62 ? '9' : '9.5'}
                              fontFamily="sans-serif"
                              fontWeight="bold"
                              textAnchor="middle"
                            >
                              {plot.sqft}sft
                            </text>
                            {isSelected && (
                              <circle
                                cx={coords.x + coords.w / 2}
                                cy={coords.y + 7}
                                r="3"
                                fill="#FFE082"
                              />
                            )}
                          </g>
                        );
                      })}

                      {/* Official DTCP Seal */}
                      <g transform="translate(420, 740)">
                        <rect x="0" y="0" width="270" height="44" rx="8" fill="#FFFDF8" stroke="#D32F2F" strokeWidth="2.4" />
                        <rect x="4" y="4" width="262" height="36" rx="6" fill="none" stroke="#D32F2F" strokeWidth="1" strokeDasharray="5 3" />
                        <text x="135" y="26" fill="#D32F2F" fontFamily="sans-serif" fontSize="12.5" fontWeight="bold" textAnchor="middle" letterSpacing="0.8">
                          {PROJECT_METADATA.approvalNo}
                        </text>
                      </g>
                    </svg>
                  ) : selectedCity === 'kovilpalayam' ? (
                    <KovilpalayamBlueprintSVG
                      plots={kovilpalayamInventory}
                      selectedPlot={selectedPlot}
                      selectedFilter={selectedFilter}
                      onSelectPlot={setSelectedPlot}
                    />
                  ) : selectedCity === 'siruvani' ? (
                    <SiruvaniBlueprintSVG
                      plots={siruvaniInventory}
                      selectedPlot={selectedPlot}
                      selectedFilter={selectedFilter}
                      onSelectPlot={setSelectedPlot}
                    />
                  ) : null}
                  </div>
                </div>

                {/* Mobile Tap Hint */}
                <div className="flex sm:hidden items-center justify-between text-[11px] font-mono text-espresso-700 px-1 py-1.5 mt-1 border-t border-[#852718]/25">
                  <span className="flex items-center gap-1.5 text-[#852718] font-bold">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                    Tap any plot to view details
                  </span>
                  <span className="text-espresso-600 font-semibold">Use + / - to zoom</span>
                </div>

                {/* Selected Plot Inspector Card */}
                {selectedPlot && (
                  <div
                    className="mt-4 p-4 rounded-xl bg-white border border-[#852718]/45 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-slate-800"
                    style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif" }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-[#852718] flex flex-col items-center justify-center text-white flex-shrink-0">
                        <span className="text-[10px] uppercase font-semibold text-slate-300">PLOT</span>
                        <span className="text-base font-bold leading-none">{selectedPlot.number}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <strong className="text-sm sm:text-base text-slate-900 font-bold">
                            {selectedPlot.sqft?.toLocaleString()} Sq.Ft · {selectedPlot.cent} Cents {selectedPlot.remSqft > 0 ? `${selectedPlot.remSqft} Sq.Ft` : ''}
                          </strong>
                          <span className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase ${getStatusColor(selectedPlot.status).badgeClass}`}>
                            {selectedPlot.status}
                          </span>
                        </div>
                        <div className="text-xs text-slate-600 mt-1 flex flex-wrap gap-x-3 gap-y-1">
                          <span>Location: <strong className="text-slate-900 font-semibold">{selectedCity === 'kambalampatti' ? 'Kambalampatti' : selectedCity === 'kovilpalayam' ? 'Kovilpalayam' : 'Siruvani'} — {currentMetadata?.shortName || currentMetadata?.name}</strong></span>
                          <span>Facing: <strong className="text-slate-900 font-semibold">{selectedPlot.facing}</strong></span>
                          <span>Road: <strong className="text-slate-900 font-semibold">{selectedPlot.road}</strong></span>
                          {selectedPlot.dim && <span>Dim: <strong className="text-slate-900 font-semibold">{selectedPlot.dim}</strong></span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => openWhatsApp(selectedPlot)}
                        className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:shadow"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                          <path d="M12.031 0C5.385 0 0 5.386 0 12.031c0 2.124.553 4.197 1.604 6.02L0 24l6.155-1.614A11.968 11.968 0 0 0 12.03 24c6.645 0 12.03-5.385 12.03-12.031C24.06 5.386 18.675 0 12.031 0zm.012 22.012c-1.808 0-3.585-.486-5.143-1.408l-.369-.219-3.817 1.001 1.019-3.721-.241-.383A9.99 9.99 0 0 1 2.012 12.03c0-5.524 4.496-10.02 10.031-10.02 5.524 0 10.02 4.496 10.02 10.02 0 5.536-4.496 10.012-10.02 10.012zm5.503-7.519c-.302-.152-1.785-.881-2.062-.981-.277-.101-.479-.152-.68.152-.202.302-.782.981-.959 1.183-.176.201-.353.226-.655.075-1.745-.875-2.894-1.559-4.04-3.535-.302-.52.302-.482.864-1.608.101-.201.05-.378-.025-.529-.075-.152-.68-1.636-.932-2.24-.244-.588-.493-.508-.68-.518-.176-.009-.378-.009-.58-.009-.201 0-.528.075-.804.378-.277.302-1.057 1.032-1.057 2.518 0 1.486 1.082 2.92 1.233 3.122.151.201 2.128 3.25 5.156 4.558 2.164.935 2.809.845 3.791.7.636-.094 1.785-.73 2.037-1.435.252-.705.252-1.309.176-1.435-.076-.125-.278-.201-.58-.352z" />
                        </svg>
                        <span>Enquire on WhatsApp</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedPlot(null)}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold cursor-pointer"
                        title="Close"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                )}

                {/* Minimal Color Legend */}
                <div className="flex flex-wrap items-center justify-center gap-4 py-2.5 px-4 mt-3 bg-[#FDF7F6] rounded-lg border border-[#852718]/35 text-xs font-mono">
                  <span className="flex items-center gap-1.5 text-espresso-900 font-semibold">
                    <span className="w-3.5 h-3.5 rounded bg-[#1D4D27] inline-block" /> AVAILABLE ({activeStats.available})
                  </span>
                  <span className="flex items-center gap-1.5 text-espresso-900 font-semibold">
                    <span className="w-3.5 h-3.5 rounded bg-[#C99E5B] inline-block" /> PRE-BOOKED ({activeStats.prebooked})
                  </span>
                  <span className="flex items-center gap-1.5 text-espresso-900 font-semibold">
                    <span className="w-3.5 h-3.5 rounded bg-[#A63826] inline-block" /> SOLD ({activeStats.sold})
                  </span>
                </div>

                {/* Footer Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-[#852718]/25">
                  <a
                    href="#plots"
                    onClick={closeModal}
                    className="px-5 py-2.5 rounded bg-[#852718] hover:bg-[#661C11] text-white font-mono text-xs font-extrabold tracking-wider transition-all shadow-md flex items-center gap-1.5"
                  >
                    EXPLORE FULL {currentMetadata?.totalPlots ? `${currentMetadata.totalPlots} PLOTS` : 'PLOTS'} IN PLOTS PAGE →
                  </a>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-5 py-2.5 rounded border border-[#852718] text-[#852718] hover:bg-[#852718]/10 font-mono text-xs font-bold tracking-wider transition-all cursor-pointer"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
          </div>
        </div>
      )}
    </section>
  );
}
