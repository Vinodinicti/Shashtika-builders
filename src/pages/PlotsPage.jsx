import React, { useState, useEffect, useMemo } from 'react';
import { PLOTS_DATA, PROJECT_METADATA } from '../data/plotsKambalapattiData';
import { KOVILPALAYAM_PLOTS_DATA, KOVILPALAYAM_METADATA } from '../data/plotsKovilpalayamData';
import { SIRUVANI_PLOTS_DATA, SIRUVANI_METADATA } from '../data/plotsSiruvaniData';
import KovilpalayamBlueprintSVG from '../components/KovilpalayamBlueprintSVG';
import SiruvaniBlueprintSVG from '../components/SiruvaniBlueprintSVG';

export default function PlotsPage() {
  // Active Layout Location: 'kambalampatti' | 'kovilpalayam' | 'siruvani'
  const [activeLocation, setActiveLocation] = useState('kambalampatti');

  // Kambalampatti plots with sync
  const [kambalampattiPlots, setKambalampattiPlots] = useState(() => {
    const saved = localStorage.getItem('shashtika_plots_inventory');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return PLOTS_DATA;
      }
    }
    return PLOTS_DATA;
  });

  // Kovilpalayam plots with sync
  const [kovilpalayamPlots, setKovilpalayamPlots] = useState(() => {
    const saved = localStorage.getItem('shashtika_plots_inventory_kovilpalayam');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return KOVILPALAYAM_PLOTS_DATA;
      }
    }
    return KOVILPALAYAM_PLOTS_DATA;
  });

  // Siruvani plots with sync
  const [siruvaniPlots, setSiruvaniPlots] = useState(() => {
    const saved = localStorage.getItem('shashtika_plots_inventory_siruvani');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return SIRUVANI_PLOTS_DATA;
      }
    }
    return SIRUVANI_PLOTS_DATA;
  });

  // Active dataset and metadata based on selected location
  const currentMetadata =
    activeLocation === 'kambalampatti'
      ? PROJECT_METADATA
      : activeLocation === 'kovilpalayam'
      ? KOVILPALAYAM_METADATA
      : SIRUVANI_METADATA;

  const activePlots =
    activeLocation === 'kambalampatti'
      ? kambalampattiPlots
      : activeLocation === 'kovilpalayam'
      ? kovilpalayamPlots
      : siruvaniPlots;

  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [tableFilter, setTableFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activePlaceIndex, setActivePlaceIndex] = useState(0);
  const [isPlaceCarouselPaused, setIsPlaceCarouselPaused] = useState(false);

  const nearbyPlaces = currentMetadata.locationHighlights?.nearbyPlaces || [];

  useEffect(() => {
    setActivePlaceIndex(0);
  }, [activeLocation]);

  useEffect(() => {
    if (isPlaceCarouselPaused || nearbyPlaces.length <= 1) return;
    const timer = setInterval(() => {
      setActivePlaceIndex((prev) => (prev + 1) % nearbyPlaces.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaceCarouselPaused, nearbyPlaces.length, activeLocation]);

  // Sync with Admin Portal changes
  useEffect(() => {
    const handleSync = () => {
      const saved = localStorage.getItem('shashtika_plots_inventory');
      if (saved) {
        try {
          setKambalampattiPlots(JSON.parse(saved));
        } catch (e) {}
      }
      const savedKovil = localStorage.getItem('shashtika_plots_inventory_kovilpalayam');
      if (savedKovil) {
        try {
          setKovilpalayamPlots(JSON.parse(savedKovil));
        } catch (e) {}
      }
      const savedSiru = localStorage.getItem('shashtika_plots_inventory_siruvani');
      if (savedSiru) {
        try {
          setSiruvaniPlots(JSON.parse(savedSiru));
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

  const stats = useMemo(() => {
    const total = activePlots.length;
    const available = activePlots.filter((p) => p.status === 'AVAILABLE').length;
    const prebooked = activePlots.filter((p) => p.status === 'PRE-BOOKED').length;
    const sold = activePlots.filter((p) => p.status === 'SOLD').length;
    return { total, available, prebooked, sold };
  }, [activePlots]);

  // Filtered plots for table
  const filteredPlots = useMemo(() => {
    return activePlots.filter((p) => {
      const matchesFilter = tableFilter === 'ALL' || p.status === tableFilter;
      const rawQuery = searchQuery.trim();
      if (!rawQuery) return matchesFilter;

      const queryLower = rawQuery.toLowerCase();
      const queryNormalized = queryLower.replace(/,/g, '');
      // Specific plot number matching (e.g. "19", "plot 19", "plot #19", "p19", "#19", "05", "5")
      const plotNumMatch = rawQuery.match(/^(?:(?:plot|p)\s*#?\s*|#\s*)?(\d+)$/i);
      if (plotNumMatch) {
        const targetNum = parseInt(plotNumMatch[1], 10);
        const maxPlotNum = activePlots.reduce((max, item) => Math.max(max, item.number), 0);
        if (targetNum >= 1 && targetNum <= maxPlotNum) {
          return matchesFilter && p.number === targetNum;
        }
      }

      const matchesSearch =
        String(p.number) === queryLower ||
        String(p.number).padStart(2, '0') === queryLower ||
        String(p.facing || '').toLowerCase().includes(queryLower) ||
        String(p.road || '').toLowerCase().includes(queryLower) ||
        String(p.status || '').toLowerCase().includes(queryLower) ||
        String(p.dim || '').toLowerCase().includes(queryLower) ||
        String(p.sqft).includes(queryNormalized) ||
        String(p.cent).includes(queryLower);

      return matchesFilter && matchesSearch;
    });
  }, [activePlots, tableFilter, searchQuery]);

  // Dynamic 4-Table chunking for 2x2 grid layout
  const tableChunks = useMemo(() => {
    if (activeLocation === 'kambalampatti') {
      return [
        { label: 'PLOTS 01 – 16', id: '01-16', plots: filteredPlots.filter((p) => p.number >= 1 && p.number <= 16) },
        { label: 'PLOTS 17 – 32', id: '17-32', plots: filteredPlots.filter((p) => p.number >= 17 && p.number <= 32) },
        { label: 'PLOTS 33 – 48', id: '33-48', plots: filteredPlots.filter((p) => p.number >= 33 && p.number <= 48) },
        { label: 'PLOTS 49 – 64', id: '49-64', plots: filteredPlots.filter((p) => p.number >= 49 && p.number <= 64) }
      ];
    } else if (activeLocation === 'kovilpalayam') {
      return [
        { label: 'PLOTS 01 – 08', id: '01-08', plots: filteredPlots.filter((p) => p.number >= 1 && p.number <= 8) },
        { label: 'PLOTS 09 – 16', id: '09-16', plots: filteredPlots.filter((p) => p.number >= 9 && p.number <= 16) },
        { label: 'PLOTS 17 – 24', id: '17-24', plots: filteredPlots.filter((p) => p.number >= 17 && p.number <= 24) },
        { label: 'PLOTS 25 – 32', id: '25-32', plots: filteredPlots.filter((p) => p.number >= 25 && p.number <= 32) }
      ];
    } else {
      return [
        { label: 'PLOTS 01 – 12', id: '01-12', plots: filteredPlots.filter((p) => p.number >= 1 && p.number <= 12) },
        { label: 'PLOTS 13 – 24', id: '13-24', plots: filteredPlots.filter((p) => p.number >= 13 && p.number <= 24) },
        { label: 'PLOTS 25 – 36', id: '25-36', plots: filteredPlots.filter((p) => p.number >= 25 && p.number <= 36) },
        { label: 'PLOTS 37 – 47', id: '37-47', plots: filteredPlots.filter((p) => p.number >= 37 && p.number <= 47) }
      ];
    }
  }, [activeLocation, filteredPlots]);

  // WhatsApp enquiry handler
  const openWhatsApp = (plot) => {
    const text = encodeURIComponent(
      `Hello SHASHTIKA Plot Developers,\n\nI am interested in Plot ${plot.number} (${plot.sqft} Sq.Ft / ${plot.cent} Cents ${plot.remSqft > 0 ? `${plot.remSqft} Sq.Ft` : ''}) at ${currentMetadata.name}, ${currentMetadata.location}.\n\nApproval No: ${currentMetadata.approvalNo}\nSurvey No: ${currentMetadata.sfNumbers}\nFacing: ${plot.facing}\nRoad: ${plot.road}\n\nPlease share the detailed site visit schedule and booking assistance.`
    );
    window.open(`https://wa.me/919363599754?text=${text}`, '_blank');
  };

  // Accurate SVG coordinate mapper for all 64 plots matching the blueprint layout
  // Expanded medium-sized plots filling layout boundary edge-to-edge
  const getPlotCoordinates = (num) => {
    // Canvas: viewBox 0 0 1180 810
    // Central 10.00m Avenue: x = 525..585 (width 60)
    // Left blocks width: 440 (x = 85..525)
    // Right blocks width: 408 (x = 585..993)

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
          hoverFill: '#266434',
          stroke: '#C6A15B',
          text: '#FFFFFF',
          badgeClass: 'bg-[#1D4D27] text-white border border-[#163D1F] font-bold'
        };
      case 'PRE-BOOKED':
        return {
          fill: '#C99E5B',
          hoverFill: '#DBB06C',
          stroke: '#8C6F34',
          text: '#1A0709',
          badgeClass: 'bg-[#C99E5B] text-[#1A0709] border border-[#B38743] font-bold'
        };
      case 'SOLD':
        return {
          fill: '#A63826',
          hoverFill: '#BF432F',
          stroke: '#6E2012',
          text: '#FFFFFF',
          badgeClass: 'bg-[#A63826] text-white border border-[#852718] font-bold'
        };
      default:
        return {
          fill: '#2B211A',
          hoverFill: '#3D2F25',
          stroke: '#C6A15B',
          text: '#FFFFFF',
          badgeClass: 'bg-espresso-800 text-white'
        };
    }
  };

  const renderPlotTable = (title, plots, rangeSubtitle) => {
    return (
      <div key={rangeSubtitle || title} className="plots-single-table-card border border-[#852718]/35 rounded-xl bg-white shadow-xs flex flex-col overflow-hidden">
        {/* Compact Table Section Header */}
        <div className="bg-white text-[#1A0709] py-2 px-2.5 border-b border-[#852718]/30 flex items-center justify-between">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#852718] flex-shrink-0" />
            <span className="font-mono font-bold text-[11px] sm:text-xs tracking-wider text-[#1A0709] uppercase truncate">
              {title}
            </span>
          </div>
          <span className="text-[9px] font-mono font-bold text-white bg-[#852718] px-1.5 py-0.5 rounded flex-shrink-0">
            {plots.length} PLOTS
          </span>
        </div>

        {/* Table Content - Fixed Layout & Pixel-Perfect Row Heights */}
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse table-fixed font-sans">
            <colgroup>
              <col style={{ width: '18%' }} />
              <col style={{ width: '23%' }} />
              <col style={{ width: '14%' }} />
              <col style={{ width: '17%' }} />
              <col style={{ width: '28%' }} />
            </colgroup>
            <thead className="bg-white text-[#852718] uppercase font-mono text-[9px] sm:text-[10px] tracking-tight">
              <tr className="h-[28px] border-b border-[#852718]/30">
                <th className="py-1 px-1 text-center font-bold border-r border-[#852718]/20">
                  PLOT
                </th>
                <th className="py-1 pr-2 text-right font-bold border-r border-[#852718]/20">
                  SQ.FT
                </th>
                <th className="py-1 px-1 text-center font-bold border-r border-[#852718]/20">
                  CENT
                </th>
                <th className="py-1 px-1 text-center font-bold border-r border-[#852718]/20">
                  EXT
                </th>
                <th className="py-1 px-1 text-center font-bold">
                  STATUS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#852718]/20 text-espresso-900 font-mono text-[10px] sm:text-xs">
              {plots.map((plot, idx) => {
                const badge = getStatusColor(plot.status);
                const isSelected = selectedPlot?.number === plot.number;
                return (
                  <tr
                    key={plot.number}
                    onClick={() => setSelectedPlot(plot)}
                    className={`h-[29px] max-h-[29px] transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#852718]/20 font-bold'
                        : idx % 2 === 1
                        ? 'bg-[#FAFAFA] hover:bg-[#852718]/10'
                        : 'bg-white hover:bg-[#852718]/10'
                    }`}
                  >
                    {/* PLOT NUMBER (Zero padded, perfectly centered with dot) */}
                    <td className="py-1 px-1 font-bold text-espresso-950 border-r border-[#852718]/20 text-center truncate">
                      <span className="inline-flex items-center gap-1.5 justify-center">
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: badge.fill }}
                        />
                        <span>{String(plot.number).padStart(2, '0')}</span>
                      </span>
                    </td>

                    {/* SQ.FT (Right-aligned, tabular numbers, aligned with header) */}
                    <td className="py-1 pr-2 font-semibold text-espresso-900 text-right border-r border-[#852718]/20 tabular-nums truncate">
                      {plot.sqft.toLocaleString()}
                    </td>

                    {/* CENT (Centered) */}
                    <td className="py-1 px-1 font-medium text-espresso-800 text-center border-r border-[#852718]/20 tabular-nums truncate">
                      {plot.cent}
                    </td>

                    {/* EXT SQ.FT (Centered) */}
                    <td className="py-1 px-1 font-medium text-espresso-700 text-center border-r border-[#852718]/20 tabular-nums truncate">
                      {plot.remSqft}
                    </td>

                    {/* STATUS BADGE (Neat, uniformly sized and centered) */}
                    <td className="py-1 px-1 text-center">
                      <span
                        className={`plot-status-pill inline-flex items-center justify-center w-full max-w-[82px] mx-auto py-0.5 px-1 rounded text-[8px] sm:text-[9.5px] font-mono font-bold tracking-tight uppercase leading-none truncate ${badge.badgeClass}`}
                      >
                        <span className="hidden sm:inline">{plot.status}</span>
                        <span className="sm:hidden">
                          {plot.status === 'AVAILABLE' ? 'AVAIL' : plot.status === 'PRE-BOOKED' ? 'BOOK' : 'SOLD'}
                        </span>
                      </span>
                    </td>
                  </tr>
                );
              })}
              {plots.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-4 text-center text-espresso-600 text-xs font-sans">
                    No plots found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="plots-page-container min-h-screen bg-white text-espresso-900 pb-20">
      
      {/* 1. HERO SECTION (100% VIEWPORT SCREEN FIT MATCHING HOME HERO) */}
      <section className="plots-hero-section hero-100vh-section">
        <div
          className="plots-full-image"
          style={{ backgroundImage: "url('/Images/Plots_Hero_Bg.jpg')" }}
        />
        <div className="hero-text-blend-overlay" />

        {/* Main Container - Exact matching max-w-[1320px] and alignment as Home Hero */}
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 w-full flex flex-col justify-center h-full relative z-[3] flex-1">
          <div className="hero-fit-content">
            <h1 className="hero-headline">
              <span className="gold-hero-badge">FIND YOUR PLOT</span>
              <br />
              <span className="home-hero-title-line" style={{ color: '#FFFDF7' }}>YOUR FUTURE</span>
              <br />
              <span className="home-hero-title-line" style={{ color: '#FFFDF7' }}>STARTS HERE</span>
            </h1>

            <div className="flex flex-wrap items-center gap-4 mt-6">
              <a
                href="#plot-masterplan-card"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('plot-masterplan-card')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#852718] text-white font-mono text-[0.78rem] font-extrabold tracking-[1.5px] border border-[#C95A47] hover:bg-[#A83B28] transition-all shadow-[0_6px_20px_rgba(0,0,0,0.45)] cursor-pointer"
              >
                EXPLORE BLUEPRINT MAP ↓
              </a>
              <a
                href="#plots-directory-card"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('plots-directory-card')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded border-[1.8px] border-[#C95A47] text-cream font-mono text-[0.78rem] font-extrabold tracking-[1.5px] bg-[#852718]/30 backdrop-blur-md hover:bg-[#852718] hover:text-white transition-all shadow-[0_4px_18px_rgba(0,0,0,0.45)] cursor-pointer"
              >
                VIEW PLOTS DIRECTORY
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN LAYOUT CONTAINER */}
      <div id="plot-masterplan-card" className="max-w-[1320px] mx-auto px-4 sm:px-8 mt-5 sm:mt-7">
        
        {/* Compact, Simple & Elegant Location Switcher & Filter Control Bar */}
        <div className="flex flex-col items-center justify-center mb-4 gap-2.5">
          
          {/* Sleek Location Segmented Switcher */}
          <div className="plots-location-switcher inline-flex items-center p-1 bg-white border border-[#852718]/40 rounded-xl shadow-2xs max-w-full overflow-x-auto">
            {[
              { id: 'kambalampatti', name: 'SAKTHIVEL AVENUE (KAMBALAMPATTI)', count: '64 PLOTS' },
              { id: 'kovilpalayam', name: 'MAGIZHUM NAGAR (KOVILPALAYAM)', count: '32 PLOTS' },
              { id: 'siruvani', name: 'SAKTHIVEL AVENUE (SIRUVANI)', count: '47 PLOTS' }
            ].map((loc) => {
              const isActive = activeLocation === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => {
                    setActiveLocation(loc.id);
                    setSelectedPlot(null);
                    setTableFilter('ALL');
                    setSelectedFilter('ALL');
                    setActivePlaceIndex(0);
                  }}
                  className={`py-1.5 px-3 sm:px-4 rounded-lg text-xs font-mono font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-[#852718] border-[1.5px] border-[#852718] shadow-xs'
                      : 'text-espresso-800 hover:text-espresso-950 hover:bg-[#852718]/10 border-[1.5px] border-transparent'
                  }`}
                >
                  <span className="font-sans font-bold tracking-wide">{loc.name}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[9.5px] font-mono font-black ${
                      isActive
                        ? 'bg-[#852718] text-white'
                        : 'bg-white text-espresso-700 border border-[#852718]/30'
                    }`}
                  >
                    {loc.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Compact Availability Status Filter Chips (PRE-BOOKED stays in Sandal #C99E5B) */}
          <div className="plots-filter-chips flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {[
              { id: 'ALL', label: `ALL (${stats.total})`, dot: null, activeClass: 'bg-[#1A0709] text-white border-[#1A0709]' },
              { id: 'AVAILABLE', label: `AVAILABLE: ${stats.available}`, dot: '#1D4D27', activeClass: 'bg-[#1D4D27] text-white border-[#163D1F]' },
              { id: 'PRE-BOOKED', label: `PRE-BOOKED: ${stats.prebooked}`, dot: '#C99E5B', activeClass: 'bg-[#C99E5B] text-espresso-950 border-[#B38743]' },
              { id: 'SOLD', label: `SOLD: ${stats.sold}`, dot: '#A63826', activeClass: 'bg-[#A63826] text-white border-[#852718]' }
            ].map((f) => {
              const isActive = selectedFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedFilter(f.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold border transition-all cursor-pointer ${
                    isActive
                      ? `${f.activeClass} shadow-2xs`
                      : 'bg-white text-espresso-800 border-[#852718]/40 hover:bg-[#852718]/10 hover:border-[#852718]'
                  }`}
                >
                  {f.dot && (
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: f.dot }}
                    />
                  )}
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>

        </div>

        {/* 3. DUAL MASTER PLAN & LOCATION SHOWCASE GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          
          {/* LEFT COLUMN: MASTER PLAN BLUEPRINT & COMPACT LEGEND (xl:col-span-9 - Plot has maximum prominence) */}
          <div className="xl:col-span-9 space-y-4">
            <div className="masterplan-card bg-white border border-[#852718]/45 rounded-xl p-4 sm:p-6 shadow-soft relative">
          
          {/* Masterplan Toolbar */}
          <div className="masterplan-toolbar flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#852718]/30">
            <div>
              <span className="architectural-tag">
                PROJECT: {activeLocation === 'kambalampatti' ? 'KAMBALAMPATTI' : activeLocation === 'kovilpalayam' ? 'KOVILPALAYAM' : 'SIRUVANI'} — {(currentMetadata.shortName || currentMetadata.name).toUpperCase()}
              </span>
              <p className="font-body text-xs sm:text-sm text-espresso-700 mt-1">
                {currentMetadata.approvalNo} • {currentMetadata.sfNumbers} • {currentMetadata.location}
              </p>
            </div>

            {/* Zoom Controls & Compass */}
            <div className="flex items-center gap-3 flex-wrap">

              {/* Zoom Buttons */}
              <div className="flex items-center gap-1 bg-white rounded border border-[#852718]/40 px-2 py-1">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.15))}
                  className="px-2 font-mono font-bold text-sm text-espresso-900 hover:text-[#852718] cursor-pointer"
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
                  className="px-2 font-mono font-bold text-sm text-espresso-900 hover:text-[#852718] cursor-pointer"
                  title="Zoom In"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(1)}
                  className="text-[10px] font-mono text-[#852718] font-bold hover:underline ml-1 cursor-pointer"
                >
                  RESET
                </button>
              </div>

              {/* Compass Direction */}
              <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-[#852718] font-bold pl-2 border-l border-[#852718]/35">
                <span>SCALE 1:500</span>
                <span className="flex items-center gap-1 text-espresso-900">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2v20M12 2l-4 4M12 2l4 4"/>
                    <circle cx="12" cy="12" r="8"/>
                  </svg>
                  NORTH ↑
                </span>
              </div>
            </div>
          </div>

          {/* Masterplan Visual Canvas */}
          <div className="masterplan-svg-container relative bg-white border border-[#852718]/40 rounded-lg p-2 sm:p-4 overflow-auto flex justify-center items-center md:min-h-[520px] w-full">
            {/* Exact Vector Blueprint Replication with Tamil Text, Numbers & Interactions */}
            <div
              className="masterplan-viewport-wrapper w-full flex justify-center transition-transform duration-200"
              style={{
                transform: zoomLevel !== 1 ? `scale(${zoomLevel})` : undefined,
                transformOrigin: 'top center',
                minWidth: zoomLevel > 1 ? `${zoomLevel * 100}%` : '100%'
              }}
            >
              {activeLocation === 'kambalampatti' ? (
                <svg
                  id="plot-masterplan-svg"
                  viewBox="0 0 1180 810"
                  className="w-full max-w-[1140px] h-auto select-none block"
                  style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.06))' }}
                >
                  <defs>
                    {/* Shadow Filter */}
                    <filter id="plot-shadow" x="-5%" y="-5%" width="110%" height="110%">
                      <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.18" />
                    </filter>
                    <filter id="selected-glow" x="-15%" y="-15%" width="130%" height="130%">
                      <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#FFE082" floodOpacity="1" />
                    </filter>
                    {/* Arrow Markers */}
                    <marker id="arrow-black" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1A0709" />
                    </marker>
                    <marker id="arrow-red" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#D32F2F" />
                    </marker>
                  </defs>

                  {/* 1. Base Paper Blueprint Canvas */}
                  <rect x="0" y="0" width="1180" height="810" fill="#FCFAF5" />
                  
                  {/* Blueprint Outer Frame Lines (matching engineering drawings) */}
                  <rect x="12" y="12" width="1156" height="786" fill="none" stroke="#1A0709" strokeWidth="2.5" />
                  <rect x="18" y="18" width="1144" height="774" fill="none" stroke="#1A0709" strokeWidth="1" />

                  {/* 2. Top Header Title (Replicating exact layout drawing title) */}
                  <text x="35" y="32" fontFamily="sans-serif" fontSize="13" fontWeight="900" fill="#1A0709" letterSpacing="0.3">
                    LAYOUT PLAN SHOWING THE PROPOSED LAYOUT OF HOUSE SITES IN S.F.NO-209/1, 222/1A1 &amp; 222/2A1B1 AT KAMBALAPATTI VILLAGE, ANAIMALAI TALUK, COIMBATORE DISTRICT.
                  </text>

                  {/* 3. North Arrow Compass (top-right) */}
                  <g transform="translate(1045, 25)">
                    {/* Compass Circle */}
                    <circle cx="20" cy="20" r="16" fill="none" stroke="#1A0709" strokeWidth="1.2" />
                    {/* North Needle */}
                    <polygon points="20,4 24,20 20,16 16,20" fill="#1A0709" />
                    <polygon points="20,36 24,20 20,24 16,20" fill="#888888" />
                    <polygon points="4,20 20,24 16,20 20,16" fill="#CCCCCC" />
                    <polygon points="36,20 20,24 24,20 20,16" fill="#CCCCCC" />
                    <text x="20" y="-3" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#1A0709">N</text>
                  </g>

                  {/* 4. Notice on Electrical Line (Top Left with arrows) */}
                  <g>
                    <text x="260" y="65" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1A0709" fontFamily="sans-serif">
                      மனுதாரர் சொந்த செலவில்
                    </text>
                    <text x="260" y="79" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1A0709" fontFamily="sans-serif">
                      மாற்றியமைக்கப்பட வேண்டிய குறைந்த
                    </text>
                    <text x="260" y="93" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1A0709" fontFamily="sans-serif">
                      அழுத்த மின்கம்பி பாதை
                    </text>
                    {/* Curved Electrical Line Path */}
                    <path
                      d="M 85,190 Q 180,95 240,110"
                      fill="none"
                      stroke="#1A0709"
                      strokeWidth="1.6"
                      strokeDasharray="5 3"
                      markerEnd="url(#arrow-black)"
                    />
                  </g>

                  {/* 5. Complete Unified Yellow Panchayat Road Network (Reduced Breadth ~55px, Flush with Plots, Zero Overlap) */}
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
                  <line x1="48" y1="675" x2="48" y2="735" stroke="#1A0709" strokeWidth="2.2" markerEnd="url(#arrow-black)" />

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
                  <line x1="546" y1="80" x2="546" y2="68" stroke="#1A0709" strokeWidth="2" markerEnd="url(#arrow-black)" />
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
                    <line x1="92" y1="-3.5" x2="116" y2="-3.5" stroke="#1A0709" strokeWidth="2" markerEnd="url(#arrow-black)" />
                  </g>

                  {/* 6. Proposed Internal Layout Roads (Warm Brown Asphalt) */}
                  {/* Central 10.00m Avenue (Vertical) */}
                  <rect
                    x="525"
                    y="180"
                    width="60"
                    height="535"
                    fill="#543D2B"
                    stroke="#8B6D1B"
                    strokeWidth="1.2"
                  />
                  <text
                    x="555"
                    y="450"
                    textAnchor="middle"
                    transform="rotate(90, 555, 450)"
                    fontSize="10.5"
                    fontWeight="bold"
                    fill="#FDF8EE"
                    fontFamily="sans-serif"
                    letterSpacing="1.2"
                  >
                    உத்தேச 10.00 மீ மனைப்பிரிவு சாலை
                  </text>

                  {/* Upper 7.20m Cross Road (Horizontal) */}
                  <rect
                    x="80"
                    y="340"
                    width="925"
                    height="44"
                    fill="#543D2B"
                    stroke="#8B6D1B"
                    strokeWidth="1.2"
                  />
                  <text
                    x="305"
                    y="366"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="bold"
                    fill="#FDF8EE"
                    fontFamily="sans-serif"
                  >
                    உத்தேச 7.20 மீ மனைப்பிரிவு சாலை
                  </text>
                  <text
                    x="760"
                    y="366"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="bold"
                    fill="#FDF8EE"
                    fontFamily="sans-serif"
                  >
                    உத்தேச 7.20 மீ மனைப்பிரிவு சாலை
                  </text>
                  <text
                    x="940"
                    y="366"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="bold"
                    fill="#FDF8EE"
                    fontFamily="sans-serif"
                  >
                    க.ச.எண் 222/1அ1
                  </text>

                  {/* Lower 9.00m Cross Road (Horizontal) */}
                  <rect
                    x="75"
                    y="536"
                    width="930"
                    height="50"
                    fill="#543D2B"
                    stroke="#8B6D1B"
                    strokeWidth="1.2"
                  />
                  <text
                    x="280"
                    y="565"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="bold"
                    fill="#FDF8EE"
                    fontFamily="sans-serif"
                  >
                    உத்தேச 9.00 மீ மனைப்பிரிவு சாலை
                  </text>
                  <text
                    x="450"
                    y="565"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="bold"
                    fill="#FDF8EE"
                    fontFamily="sans-serif"
                  >
                    க.ச.எண் 209/1
                  </text>
                  <text
                    x="760"
                    y="565"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="bold"
                    fill="#FDF8EE"
                    fontFamily="sans-serif"
                  >
                    உத்தேச 9.00 மீ மனைப்பிரிவு சாலை
                  </text>
                  <text
                    x="940"
                    y="565"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="bold"
                    fill="#FDF8EE"
                    fontFamily="sans-serif"
                  >
                    க.ச.எண் 209/2அ1பி1
                  </text>

                  {/* 7. Public Purpose Amenities (Next to Plot 51) */}
                  {/* Park (பொது உபயோகம் - Purple) */}
                  <rect
                    x="885"
                    y="460"
                    width="56"
                    height="76"
                    fill="#7E57C2"
                    stroke="#5E35B1"
                    strokeWidth="1.2"
                    rx="1"
                  />
                  <text x="913" y="493" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#FFFFFF" fontFamily="sans-serif">
                    பொது
                  </text>
                  <text x="913" y="507" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#FFFFFF" fontFamily="sans-serif">
                    உபயோகம்
                  </text>

                  {/* EB (TANGEDCO - Green) */}
                  <rect
                    x="941"
                    y="460"
                    width="52"
                    height="76"
                    fill="#2E7D32"
                    stroke="#1B5E20"
                    strokeWidth="1.2"
                    rx="1"
                  />
                  <text x="967" y="493" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#FFFFFF" fontFamily="sans-serif">
                    EB
                  </text>
                  <text x="967" y="507" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#A7F3D0" fontFamily="sans-serif">
                    TANGEDCO
                  </text>

                  {/* Arrows pointing to Park & TANGEDCO */}
                  <g>
                    <path d="M 1015,488 L 935,488" fill="none" stroke="#1A0709" strokeWidth="1.2" markerEnd="url(#arrow-black)" />
                    <text x="1020" y="491" fontSize="9" fontWeight="bold" fill="#1A0709" fontFamily="sans-serif">
                      ← பொது உபயோகம்
                    </text>
                    <path d="M 1015,512 L 975,512" fill="none" stroke="#1A0709" strokeWidth="1.2" markerEnd="url(#arrow-black)" />
                    <text x="1020" y="515" fontSize="9" fontWeight="bold" fill="#1A0709" fontFamily="sans-serif">
                      ← TANGEDCO
                    </text>
                  </g>

                  {/* 8. Red Boundary Dimension Overlays (Exact numbers from blueprint) */}
                  <g fill="#D32F2F" fontFamily="monospace" fontWeight="bold" fontSize="9.5">
                    {/* North Boundary */}
                    <text x="300" y="184">113.6</text>
                    <text x="440" y="184">24'-9"</text>
                    <text x="890" y="184">17.6</text>
                    <text x="945" y="184">18.6</text>

                    {/* West Boundary */}
                    <text x="78" y="325" transform="rotate(-90, 78, 325)">81.0</text>

                    {/* East Boundary */}
                    <text x="1005" y="450" transform="rotate(90, 1005, 450)">60.4</text>

                    {/* South Boundary */}
                    <text x="300" y="718" fontSize="10.5">123.4</text>
                    <text x="800" y="718" fontSize="10.5">10.8</text>

                    {/* Plot Dimensions marked along roads */}
                    <text x="120" y="184" fontSize="8.5">30'-0"</text>
                    <text x="180" y="184" fontSize="8.5">30'-0"</text>
                    <text x="240" y="184" fontSize="8.5">30'-0"</text>
                    <text x="615" y="184" fontSize="8.5">25'-0"</text>
                    <text x="680" y="184" fontSize="8.5">30'-0"</text>
                    <text x="750" y="184" fontSize="8.5">30'-0"</text>
                    <text x="820" y="184" fontSize="8.5">30'-0"</text>

                    {/* Middle road dimensions */}
                    <text x="130" y="337" fontSize="8.5">30'-0"</text>
                    <text x="250" y="337" fontSize="8.5">30'-0"</text>
                    <text x="620" y="337" fontSize="8.5">25'-0"</text>
                    <text x="750" y="337" fontSize="8.5">30'-0"</text>

                    {/* Park/EB red dimensions */}
                    <text x="890" y="456" fontSize="8">23'-3"</text>
                    <text x="945" y="456" fontSize="8">13'-6"</text>
                  </g>

                  {/* Adjoining Survey Labels outside site */}
                  <g fill="#1A0709" fontFamily="sans-serif" fontWeight="bold" fontSize="9.5">
                    <text x="1010" y="415">க.ச.எண் 222/1அ2</text>
                    <text x="1010" y="605">க.ச.எண் 222/2அ1பி2</text>
                    <text x="300" y="732" fontSize="10">க.ச.எண் 209/2</text>
                    <text x="800" y="732" fontSize="10">க.ச.எண் 222/2அ1அ</text>
                  </g>

                  {/* 9. Render All 64 Plots */}
                  {kambalampattiPlots.map((plot) => {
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
                        {/* Plot Base Rectangle */}
                        <rect
                          x={coords.x}
                          y={coords.y}
                          width={coords.w}
                          height={coords.h}
                          fill={colors.fill}
                          stroke={isSelected ? '#FFE082' : colors.stroke}
                          strokeWidth={isSelected ? '3.5' : '1.2'}
                          rx="2"
                          filter={isSelected ? 'url(#selected-glow)' : 'url(#plot-shadow)'}
                        />

                        {/* Plot Number */}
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

                        {/* Plot Sq.Ft Area */}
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

                        {/* Selected Indicator Pin */}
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

                  {/* 10. Official DTCP Approval Stamp Box at Bottom Center */}
                  <g transform="translate(420, 740)">
                    {/* Double bordered red seal */}
                    <rect
                      x="0"
                      y="0"
                      width="270"
                      height="44"
                      rx="8"
                      fill="#FFFDF8"
                      stroke="#D32F2F"
                      strokeWidth="2.4"
                    />
                    <rect
                      x="4"
                      y="4"
                      width="262"
                      height="36"
                      rx="6"
                      fill="none"
                      stroke="#D32F2F"
                      strokeWidth="1"
                      strokeDasharray="5 3"
                    />
                    <text
                      x="135"
                      y="26"
                      fill="#D32F2F"
                      fontFamily="sans-serif"
                      fontSize="12.5"
                      fontWeight="bold"
                      textAnchor="middle"
                      letterSpacing="0.8"
                    >
                      {PROJECT_METADATA.approvalNo}
                    </text>
                  </g>
                </svg>
              ) : activeLocation === 'kovilpalayam' ? (
                <KovilpalayamBlueprintSVG
                  plots={activePlots}
                  selectedPlot={selectedPlot}
                  selectedFilter={selectedFilter}
                  onSelectPlot={setSelectedPlot}
                />
              ) : (
                <SiruvaniBlueprintSVG
                  plots={activePlots}
                  selectedPlot={selectedPlot}
                  selectedFilter={selectedFilter}
                  onSelectPlot={setSelectedPlot}
                />
              )}
            </div>
          </div>
          
          {/* Mobile Interactive Hint */}
          <div className="flex sm:hidden items-center justify-between text-[11px] font-mono text-espresso-700 px-1 py-2 mt-2 border-t border-[#852718]/25">
            <span className="flex items-center gap-1.5 text-[#852718] font-bold">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Tap any plot to view specs &amp; book
            </span>
            <span className="text-espresso-600 font-semibold">
              Use + / - to zoom
            </span>
          </div>
        </div>

        {/* 4. PLOT STATUS COLOR CODE LEGEND NOTE (COMPACT 1-LINE EACH) */}
        <div className="plot-legend-banner mt-5 bg-white border border-[#852718]/40 rounded-xl p-3 sm:p-4 shadow-xs">
          <div className="legend-title flex items-center gap-2 font-mono text-[11px] font-bold text-[#852718] uppercase tracking-wider mb-2.5">
            <span className="w-3.5 h-0.5 bg-[#852718]" />
            PLOT AVAILABILITY COLOR CODE NOTE
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* AVAILABLE (GREEN) - Clean, small & simple */}
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-emerald-700/25 shadow-2xs">
              <span className="w-3 h-3 rounded bg-[#1D4D27] flex-shrink-0" />
              <div className="text-xs text-espresso-950 whitespace-nowrap">
                <strong className="text-[#1D4D27] font-bold">AVAILABLE (GREEN):</strong>{' '}
                <span className="font-semibold text-gray-900">{stats.available} Plots</span>
              </div>
            </div>

            {/* PRE-BOOKED (SANDAL) - Clean, small & simple */}
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-amber-600/25 shadow-2xs">
              <span className="w-3 h-3 rounded bg-[#C99E5B] flex-shrink-0" />
              <div className="text-xs text-espresso-950 whitespace-nowrap">
                <strong className="text-[#8A6324] font-bold">PRE-BOOKED (SANDAL):</strong>{' '}
                <span className="font-semibold text-gray-900">{stats.prebooked} Plots</span>
              </div>
            </div>

            {/* SOLD (RED) - Clean, small & simple */}
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-red-700/25 shadow-2xs">
              <span className="w-3 h-3 rounded bg-[#A63826] flex-shrink-0" />
              <div className="text-xs text-espresso-950 whitespace-nowrap">
                <strong className="text-[#A63826] font-bold">SOLD (RED):</strong>{' '}
                <span className="font-semibold text-gray-900">{stats.sold} Plots</span>
              </div>
            </div>
          </div>
        </div>
          </div>
          {/* END LEFT COLUMN */}

          {/* RIGHT COLUMN: LOCATION, AMENITIES & AVAILABILITY CARD (COMPACT AUXILIARY SIDEBAR - xl:col-span-3) */}
          <div className="plots-location-sidebar xl:col-span-3">
            {currentMetadata.locationHighlights && (
              <div className="bg-white border border-[#852718]/45 rounded-xl overflow-hidden shadow-xs flex flex-col">

                {/* Card Details */}
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col">
                  {/* Header Titles */}
                  <div className="mb-2.5 pb-2 border-b border-[#852718]/25">
                    <span className="text-[10px] font-bold text-[#852718] uppercase tracking-wider block font-mono">
                      LOCATION HIGHLIGHTS
                    </span>
                    <h3 className="font-bold text-sm sm:text-base text-espresso-950 mt-0.5 leading-snug">
                      {currentMetadata.locationHighlights.title}
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {currentMetadata.locationHighlights.subtitle}
                    </p>
                  </div>

                  {/* NEAREST FAMOUS PLACES BUTTON + ONE-BY-ONE IMAGE & 1-LINE SUBTITLE */}
                  {nearbyPlaces.length > 0 && (() => {
                    const currentPlace = nearbyPlaces[activePlaceIndex % nearbyPlaces.length] || nearbyPlaces[0];
                    return (
                      <div
                        className="nearest-places-showcase"
                        onMouseEnter={() => setIsPlaceCarouselPaused(true)}
                        onMouseLeave={() => setIsPlaceCarouselPaused(false)}
                      >
                        <div className="flex items-center justify-between gap-1.5 mb-2.5 w-full min-w-0">
                          <button
                            type="button"
                            onClick={() => setActivePlaceIndex((prev) => (prev + 1) % nearbyPlaces.length)}
                            className="flex-1 min-w-0 py-2 px-2.5 rounded-lg bg-[#852718] hover:bg-[#631B10] text-white text-[10.5px] font-mono font-bold uppercase tracking-wide transition-all cursor-pointer shadow-xs flex items-center justify-between gap-1.5"
                            title="Click to view next nearest famous place"
                          >
                            <span className="truncate">Nearest Famous Places</span>
                            <span className="px-1.5 py-0.5 rounded bg-white/20 text-[9.5px] font-extrabold flex-shrink-0">
                              {(activePlaceIndex % nearbyPlaces.length) + 1}/{nearbyPlaces.length}
                            </span>
                          </button>

                          <div className="flex items-center gap-1 flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => setActivePlaceIndex((prev) => (prev - 1 + nearbyPlaces.length) % nearbyPlaces.length)}
                              aria-label="Previous Famous Place"
                              className="w-7 h-7 rounded-lg bg-white border border-[#852718]/35 text-[#852718] hover:bg-[#852718] hover:text-white flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
                            >
                              ‹
                            </button>
                            <button
                              type="button"
                              onClick={() => setActivePlaceIndex((prev) => (prev + 1) % nearbyPlaces.length)}
                              aria-label="Next Famous Place"
                              className="w-7 h-7 rounded-lg bg-white border border-[#852718]/35 text-[#852718] hover:bg-[#852718] hover:text-white flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
                            >
                              ›
                            </button>
                          </div>
                        </div>

                        {/* Single Place Image + Full Title & 2-Line Description */}
                        <div className="rounded-xl overflow-hidden border border-[#852718]/30 bg-white shadow-2xs">
                          <div className="nearest-place-carousel-img relative h-44 sm:h-48 w-full overflow-hidden bg-gray-100">
                            <img
                              key={currentPlace.image}
                              src={currentPlace.image}
                              alt={currentPlace.name}
                              className={`w-full h-full object-cover ${currentPlace.imagePosition || 'object-center'} transition-opacity duration-300`}
                            />
                          </div>

                          <div className="px-3 py-2.5 bg-white border-t border-[#852718]/20">
                            <div className="text-xs font-extrabold text-[#1A0709] leading-snug">
                              {currentPlace.name}
                            </div>
                            {currentPlace.desc && (
                              <div className="text-[11px] text-espresso-700 leading-snug mt-1">
                                {currentPlace.desc}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Stepper Dots */}
                        <div className="flex items-center justify-center gap-1.5 mt-2">
                          {nearbyPlaces.map((place, idx) => {
                            const active = idx === (activePlaceIndex % nearbyPlaces.length);
                            return (
                              <button
                                key={place.name}
                                type="button"
                                onClick={() => setActivePlaceIndex(idx)}
                                aria-label={`Show ${place.name}`}
                                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                  active ? 'w-5 bg-[#852718]' : 'w-1.5 bg-[#852718]/25 hover:bg-[#852718]/50'
                                }`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Compact Action Buttons */}
                  <div className="mt-3.5 pt-3 border-t border-[#852718]/25 space-y-2">
                    {currentMetadata.googleMapsUrl && (
                      <a
                        href={currentMetadata.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-3 rounded-lg bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 text-xs font-semibold text-center transition-all cursor-pointer shadow-2xs flex items-center justify-center gap-1.5"
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-[#852718]">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <span>View on Google Maps ↗</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const text = encodeURIComponent(
                          `Hello SHASHTIKA Plot Developers,\n\nI am interested in plots at ${currentMetadata.name} (${currentMetadata.location}).\n\nPlease share layout availability and pricing details.`
                        );
                        window.open(`https://wa.me/919363599754?text=${text}`, '_blank');
                      }}
                      className="w-full py-2.5 px-3 rounded-lg bg-gray-900 hover:bg-black text-white text-xs font-semibold text-center transition-all cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-[#25D366]">
                        <path d="M12.031 0C5.385 0 0 5.386 0 12.031c0 2.124.553 4.197 1.604 6.02L0 24l6.155-1.614A11.968 11.968 0 0 0 12.03 24c6.645 0 12.03-5.385 12.03-12.031C24.06 5.386 18.675 0 12.031 0zm.012 22.012c-1.808 0-3.585-.486-5.143-1.408l-.369-.219-3.817 1.001 1.019-3.721-.241-.383A9.99 9.99 0 0 1 2.012 12.03c0-5.524 4.496-10.02 10.031-10.02 5.524 0 10.02 4.496 10.02 10.02 0 5.536-4.496 10.012-10.02 10.012zm5.503-7.519c-.302-.152-1.785-.881-2.062-.981-.277-.101-.479-.152-.68.152-.202.302-.782.981-.959 1.183-.176.201-.353.226-.655.075-1.745-.875-2.894-1.559-4.04-3.535-.302-.52.302-.482.864-1.608.101-.201.05-.378-.025-.529-.075-.152-.68-1.636-.932-2.24-.244-.588-.493-.508-.68-.518-.176-.009-.378-.009-.58-.009-.201 0-.528.075-.804.378-.277.302-1.057 1.032-1.057 2.518 0 1.486 1.082 2.92 1.233 3.122.151.201 2.128 3.25 5.156 4.558 2.164.935 2.809.845 3.791.7.636-.094 1.785-.73 2.037-1.435.252-.705.252-1.309.176-1.435-.076-.125-.278-.201-.58-.352z" />
                      </svg>
                      <span>Enquire About Plots →</span>
                    </button>
                  </div>
                </div>

              </div>
            )}
          </div>
          {/* END RIGHT COLUMN */}

        </div>
        {/* END DUAL MASTER PLAN & LOCATION SHOWCASE GRID */}

        {/* 5. COMPLETE PLOTS DIRECTORY SPECIFICATION TABLE */}
        <div id="plots-directory-card" className="layout-summary-table-card mt-10 bg-white border border-[#852718]/45 rounded-xl p-5 sm:p-7 shadow-soft">
          
          <div className="plots-table-header-bar flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#852718]/30">
            <div>
              <span className="architectural-tag">OFFICIAL MASTER PLAN EXTENT DIRECTORY</span>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-espresso-900 mt-1">
                HOUSE SITES EXTENT DETAILS (PLOTS 01 TO {activePlots.length})
              </h3>
              <p className="font-mono text-xs text-[#852718] font-semibold mt-0.5">
                DTCP Approval: {currentMetadata.approvalNo} • {currentMetadata.sfNumbers}
              </p>
            </div>

            {/* Filter Chips with exact color coordination (PRE-BOOKED stays in Sandal #C99E5B) */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'ALL', label: 'ALL', count: stats.total, activeClass: 'bg-espresso-900 text-[#F5D6D0] border-[#852718]' },
                { id: 'AVAILABLE', label: 'AVAILABLE', count: stats.available, activeClass: 'bg-[#1D4D27] text-white border-[#163D1F]' },
                { id: 'PRE-BOOKED', label: 'PRE-BOOKED', count: stats.prebooked, activeClass: 'bg-[#C99E5B] text-[#1A0709] border-[#B38743]' },
                { id: 'SOLD', label: 'SOLD', count: stats.sold, activeClass: 'bg-[#A63826] text-white border-[#852718]' }
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setTableFilter(btn.id)}
                  className={`px-3 py-1.5 rounded text-xs font-mono font-bold border transition-colors cursor-pointer ${
                    tableFilter === btn.id
                      ? btn.activeClass
                      : 'bg-white text-espresso-800 border-[#852718]/40 hover:bg-[#852718]/15'
                  }`}
                >
                  {btn.label} ({btn.count})
                </button>
              ))}
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 my-4">
            <div className="relative w-full max-w-sm">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plot number (e.g. 19), facing, sqft..."
                className="w-full bg-white border border-[#852718]/40 rounded px-3 py-2 pl-9 pr-8 text-xs sm:text-sm text-espresso-900 placeholder:text-espresso-600 focus:outline-none focus:border-[#852718]"
              />
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="absolute left-3 top-2.5 text-espresso-600 pointer-events-none"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-2 text-espresso-600 hover:text-espresso-950 font-bold text-sm w-5 h-5 flex items-center justify-center rounded-full hover:bg-[#852718]/15 transition-colors cursor-pointer"
                >
                  &times;
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-mono font-bold text-[#852718] hover:text-[#661C11] underline cursor-pointer"
                >
                  Clear search
                </button>
              )}
              <span className="font-mono text-xs text-espresso-700">
                Showing <strong>{filteredPlots.length}</strong> of {stats.total} plots
              </span>
            </div>
          </div>

          {/* Directory Plots Grid or Focused Search Result Card */}
          {searchQuery.trim() ? (
            filteredPlots.length === 0 ? (
              <div className="p-8 bg-white border border-[#852718]/35 rounded-xl text-center shadow-xs my-2">
                <h4 className="font-heading font-bold text-sm sm:text-base text-espresso-950">
                  No plots found matching &ldquo;{searchQuery.trim()}&rdquo;
                </h4>
                <p className="text-xs text-espresso-700 mt-1 max-w-sm mx-auto">
                  Please verify the plot number or clear search to browse all {stats.total} plots.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-3.5 px-4 py-1.5 rounded bg-[#852718] hover:bg-[#661C11] text-white font-mono text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  CLEAR SEARCH
                </button>
              </div>
            ) : filteredPlots.length <= 16 ? (
              <div className="max-w-xl mx-auto w-full p-2 bg-white rounded-xl border border-[#852718]/35 shadow-xs my-1">
                {renderPlotTable(
                  filteredPlots.length === 1
                    ? `PLOT ${String(filteredPlots[0].number).padStart(2, '0')} DETAILS`
                    : `SEARCH RESULTS (${filteredPlots.length} PLOTS)`,
                  filteredPlots,
                  'search'
                )}
              </div>
            ) : (
              <div className="plots-tables-grid grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 border border-[#852718]/30 rounded-lg p-1.5 sm:p-2 bg-white">
                {tableChunks
                  .filter((chunk) => chunk.plots.length > 0)
                  .map((chunk) => renderPlotTable(chunk.label, chunk.plots, chunk.id))}
              </div>
            )
          ) : (
            <div className="plots-tables-grid grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 border border-[#852718]/30 rounded-lg p-1.5 sm:p-2 bg-white">
              {tableChunks.map((chunk) => renderPlotTable(chunk.label, chunk.plots, chunk.id))}
            </div>
          )}

          {/* Masterplan Summary Footnote */}
          <div className="mt-4 p-3 bg-white rounded border border-[#852718]/35 flex flex-wrap items-center justify-between text-xs text-espresso-700 font-mono">
            <span>TOTAL PLOTS: <strong>{currentMetadata.totalPlots}</strong></span>
            <span>TOTAL AREA: <strong>{currentMetadata.totalArea}</strong></span>
            <span>DTCP NO: <strong>{currentMetadata.approvalNo}</strong></span>
          </div>

        </div>

      </div>

      {/* 6. PLOT INSPECTOR MODAL (CLEAN, NEAT & HIGHLY READABLE FORMAT) */}
      {selectedPlot && (
        <div
          className="plot-inspector-overlay fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedPlot(null)}
          style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif" }}
        >
          <div
            className="plot-inspector-modal w-full max-w-lg bg-white rounded-2xl p-5 sm:p-6 shadow-2xl relative animate-modalFadeIn max-h-[92vh] overflow-y-auto text-slate-800 border border-[#852718]/45"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Plot Badge, Status & Close Button */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 bg-slate-900 text-white rounded-lg font-bold text-xs sm:text-sm tracking-wide shadow-xs">
                  Plot {selectedPlot.number}
                </span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${getStatusColor(selectedPlot.status).badgeClass}`}>
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: getStatusColor(selectedPlot.status).fill }}
                  />
                  {selectedPlot.status}
                </span>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedPlot(null)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center text-xl font-semibold transition-colors cursor-pointer"
                title="Close"
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            {/* Plot Heading & Location Subtitle */}
            <div className="mt-3.5 mb-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                Plot {selectedPlot.number} — {selectedPlot.facing}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-900">
                  {activeLocation === 'kambalampatti'
                    ? 'Kambalampatti'
                    : activeLocation === 'kovilpalayam'
                    ? 'Kovilpalayam'
                    : 'Siruvani'}{' '}
                  — {currentMetadata.shortName || currentMetadata.name}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-[#852718] font-semibold">{currentMetadata.approvalNo}</span>
              </p>
            </div>

            {/* 1. EXTENT STATS: Sq.Ft and Cent with identical clean dark font & color */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 mb-4">
              <div className="grid grid-cols-2 divide-x divide-slate-200">
                {/* Total Land Extent */}
                <div className="pr-3 sm:pr-4">
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Total Land Area
                  </div>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {selectedPlot.sqft?.toLocaleString()}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      Sq.Ft
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    100% DTCP Approved area
                  </div>
                </div>

                {/* Extent in Cents (Exact Same Font, Color & Weight) */}
                <div className="pl-3 sm:pl-4">
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Extent in Cents
                  </div>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {selectedPlot.cent} Cents
                    </span>
                    {selectedPlot.remSqft > 0 && (
                      <span className="text-sm sm:text-base font-semibold text-slate-900">
                        {selectedPlot.remSqft} Sq.Ft
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Revenue cent measurement
                  </div>
                </div>
              </div>
            </div>

            {/* 2. NEAT SPECIFICATION DETAILS (Clean Structured Key-Value Table) */}
            <div className="border border-slate-200 rounded-xl overflow-hidden mb-4">
              <table className="plot-inspector-specs-table w-full text-left border-collapse text-xs sm:text-sm">
                <tbody>
                  <tr className="border-b border-slate-100 bg-white hover:bg-slate-50/50">
                    <td className="py-2.5 px-3.5 text-slate-500 font-medium w-40">Dimensions</td>
                    <td className="py-2.5 px-3.5 text-slate-900 font-semibold text-right sm:text-left">
                      {selectedPlot.dim || 'Standard Plot Extent'}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/40 hover:bg-slate-50/80">
                    <td className="py-2.5 px-3.5 text-slate-500 font-medium">Facing Direction</td>
                    <td className="py-2.5 px-3.5 text-slate-900 font-semibold text-right sm:text-left">
                      {selectedPlot.facing}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-white hover:bg-slate-50/50">
                    <td className="py-2.5 px-3.5 text-slate-500 font-medium">Road Width &amp; Access</td>
                    <td className="py-2.5 px-3.5 text-slate-900 font-semibold text-right sm:text-left">
                      {selectedPlot.road}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/40 hover:bg-slate-50/80">
                    <td className="py-2.5 px-3.5 text-slate-500 font-medium">Survey Numbers</td>
                    <td className="py-2.5 px-3.5 text-slate-900 font-semibold text-right sm:text-left">
                      {currentMetadata.sfNumbers}
                    </td>
                  </tr>
                  <tr className="bg-white hover:bg-slate-50/50">
                    <td className="py-2.5 px-3.5 text-slate-500 font-medium">Taluk &amp; Village</td>
                    <td className="py-2.5 px-3.5 text-slate-900 font-semibold text-right sm:text-left">
                      {currentMetadata.location}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 3. GOVERNMENT DTCP APPROVAL & LEGAL CLEARANCE */}
            <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-3.5 sm:p-4 mb-4">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-emerald-200/60 flex-wrap gap-2">
                <span className="text-xs font-bold text-emerald-950 uppercase tracking-wide flex items-center gap-1.5">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-emerald-700">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  Government DTCP Approval
                </span>
                <span className="text-xs font-bold text-emerald-900">
                  {currentMetadata.approvalNo}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-emerald-950 font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-700 font-bold text-sm">✓</span> 100% Clear Title
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-700 font-bold text-sm">✓</span> Individual Patta Eligible
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-700 font-bold text-sm">✓</span> Ready for Registration
                </div>
              </div>
            </div>

            {/* 4. ACTIONS: ENQUIRE VIA WHATSAPP & CALL HELPLINE */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => openWhatsApp(selectedPlot)}
                className="flex-1 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold tracking-wide text-center cursor-pointer shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                  <path d="M12.031 0C5.385 0 0 5.386 0 12.031c0 2.124.553 4.197 1.604 6.02L0 24l6.155-1.614A11.968 11.968 0 0 0 12.03 24c6.645 0 12.03-5.385 12.03-12.031C24.06 5.386 18.675 0 12.031 0zm.012 22.012c-1.808 0-3.585-.486-5.143-1.408l-.369-.219-3.817 1.001 1.019-3.721-.241-.383A9.99 9.99 0 0 1 2.012 12.03c0-5.524 4.496-10.02 10.031-10.02 5.524 0 10.02 4.496 10.02 10.02 0 5.536-4.496 10.012-10.02 10.012zm5.503-7.519c-.302-.152-1.785-.881-2.062-.981-.277-.101-.479-.152-.68.152-.202.302-.782.981-.959 1.183-.176.201-.353.226-.655.075-1.745-.875-2.894-1.559-4.04-3.535-.302-.52.302-.482.864-1.608.101-.201.05-.378-.025-.529-.075-.152-.68-1.636-.932-2.24-.244-.588-.493-.508-.68-.518-.176-.009-.378-.009-.58-.009-.201 0-.528.075-.804.378-.277.302-1.057 1.032-1.057 2.518 0 1.486 1.082 2.92 1.233 3.122.151.201 2.128 3.25 5.156 4.558 2.164.935 2.809.845 3.791.7.636-.094 1.785-.73 2.037-1.435.252-.705.252-1.309.176-1.435-.076-.125-.278-.201-.58-.352z" />
                </svg>
                <span>Enquire via WhatsApp</span>
              </button>
              <a
                href="tel:+919363599754"
                className="px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-black text-white text-sm font-bold tracking-wide text-center cursor-pointer shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>Call Helpline</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
