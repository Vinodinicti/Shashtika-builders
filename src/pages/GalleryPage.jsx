import React, { useState, useEffect, useMemo } from 'react';
import { DEFAULT_GALLERY_IMAGES, loadMasterGalleryImages, GALLERY_CATEGORIES } from '../data/galleryData';

// Project Database - Real SHASHTIKA Layouts & Developments matching Plots Page
const galleryProjects = [
  {
    id: 'proj-kambalampatti',
    category: 'plotted',
    categoryBadge: 'PLOTTED LAYOUT',
    verticalLabel: 'KAMBALAMPATTI ENCLAVE',
    title: 'Kambalampatti Village Layout',
    modalTitle: 'SHASHTIKA KAMBALAMPATTI TOWNSHIP',
    location: 'Kambalapatti Village, Anaimalai Taluk, Coimbatore District',
    locationTag: 'ANAIMALAI TALUK CORRIDOR',
    tag: '64 DTCP PLOTS • 40FT & 33FT ROADS',
    status: '100% DTCP APPROVED',
    modalStatus: 'DTCP NO: 02/2025',
    statusBadgeClass: 'bg-gold-primary text-[#1A0709]',
    img: '/Images/Shashtika_Palm_Layout.jpg',
    cadLabel: 'DTCP NO: 02/2025',
    shortSpecs: '64 Plots • 40ft & 33ft Roads',
    totalPlots: '64 DTCP Approved Plots (1 Acre 80 Cents)',
    roadWidth: '40 FT (12.00m) & 33 FT (10.00m) Panchayat Tar Roads',
    plotSizes: '1,200 to 2,400 Sq.Ft (2.75 to 5.5 Cents)',
    approval: 'DTCP Approval No. 02/2025 (ம.வ / கோ.உ.தி.மு. எண்: 02/2025)',
    price: 'Budget-Friendly Direct Registry',
    highlights: '100% DTCP approved (02/2025), S.F.No 209/1, 222/1A1 & 222/2A1B1, 10% land gifted to Panchayat for Children Park & Green Space, sweet natural groundwater, TANGEDCO electricity, 15 mins to Aliyar Dam & Pollachi.',
    description: 'Prime 1 Acre 80 Cents gated plotted township located in Kambalapatti Village, Anaimalai Taluk. Features 64 clear-title plots with wide 40ft and 33ft asphalt tar roads, serene coconut grove ambiance, and 100% clear parent documents.'
  },
  {
    id: 'proj-kovilpalayam',
    category: 'plotted',
    categories: ['plotted', 'villas'],
    categoryBadge: 'VILLAS & PLOTS',
    verticalLabel: 'KOVILPALAYAM MAGIZHUM NAGAR',
    title: 'SHASHTIKA Magizhum Nagar',
    modalTitle: 'SHASHTIKA MAGIZHUM NAGAR',
    location: 'Pollachi Main Road State Highway Frontage, Kovilpalayam, Coimbatore',
    locationTag: 'POLLACHI MAIN ROAD HIGHWAY',
    tag: '32 DTCP VILLA PLOTS • STATE HIGHWAY',
    status: 'DTCP APPROVED',
    modalStatus: 'LIMITED 32 PLOTS',
    statusBadgeClass: 'bg-gold-primary text-[#1A0709]',
    img: '/Images/Kovilpalayam_Realistic_Plots.jpg',
    cadLabel: 'STATE HIGHWAY FRONTAGE',
    shortSpecs: '32 Units • 40ft Highway Frontage',
    totalPlots: '32 DTCP Approved Individual Villas & Plots',
    roadWidth: '40 FT Highway & 30 FT / 24 FT Internal Tar Roads',
    plotSizes: '1,200 to 2,400 Sq.Ft (2.75 to 5.5 Cents)',
    approval: '100% DTCP Approved Layout (32 மனைகள் மட்டும்)',
    price: 'Affordable Luxury Plot Pricing',
    highlights: 'Direct frontage on 40 FT (12.20m) Pollachi Main Road State Highway, 10 mins from Pollachi Town centre, solar LED street lighting, abundant sweet groundwater table, gated community entrance arch.',
    description: 'Exclusive 32-plot boutique gated residential layout situated directly on Pollachi Main Road State Highway at Kovilpalayam. Designed for premium custom villa construction with solar streetlights and instant Patta registration.'
  },
  {
    id: 'proj-siruvani',
    category: 'plotted',
    categoryBadge: 'FOOTHILLS PLOTS',
    verticalLabel: 'SIRUVANI SAKTHIVEL AVENUE',
    title: "SHASHTIKA Sakthivel's Avenue",
    modalTitle: "SHASHTIKA SAKTHIVEL'S AVENUE",
    location: 'Siruvani Main Road, WQWH+W57 Madawarayapuram, Coimbatore',
    locationTag: 'SIRUVANI FOOTHILLS CORRIDOR',
    tag: '47 DTCP APPROVED PLOTS • SIRUVANI WATER',
    status: 'DTCP APPROVED',
    modalStatus: 'DTCP NO: 261/2025',
    statusBadgeClass: 'bg-gold-primary text-[#1A0709]',
    img: '/Images/Shashtika_Plot_Milestone_Avenue.jpg',
    cadLabel: 'DTCP NO: 261/2025',
    shortSpecs: '47 Plots • 30ft & 28ft Tar Roads',
    totalPlots: '47 DTCP Approved Plots (1 Acre 80 Cents)',
    roadWidth: '30 FT & 28 FT Engineered Tar Roads',
    plotSizes: '1,099 to 1,870 Sq.Ft (2.52 to 4.29 Cents)',
    approval: 'DTCP Approval No. 261/2025 • S.F.NO-89/1A2A, 89/1A3A1 & 89/1A3B',
    price: 'Starting ₹ 14.50 Lakhs',
    highlights: 'Scenic Western Ghats foothills setting on Siruvani Main Road, dedicated layout water tank with pure sweet Siruvani drinking water, prime commercial entrance space reserve, 30ft & 28ft tar roads with concrete curbs.',
    description: "Magnificent 47-plot foothills residential township spanning 1 Acre 80 Cents on Siruvani Main Road, Madawarayapuram. Breathtaking Western Ghats mountain vistas, abundant sweet Siruvani groundwater, and DTCP sanction 261/2025."
  },
  {
    id: 'proj-infra',
    category: 'infra',
    categoryBadge: 'INFRASTRUCTURE',
    verticalLabel: 'SHASHTIKA GATED SECURITY',
    title: 'Gated Security Arch & Infrastructure',
    modalTitle: 'GRAND ENTRANCE ARCH & ROADS',
    location: 'Kambalampatti, Kovilpalayam & Siruvani Enclaves',
    locationTag: 'CIVIL INFRASTRUCTURE',
    tag: 'ARCHITECTURAL GRAND ENTRY',
    status: '100% COMPLETED',
    modalStatus: 'INFRASTRUCTURE READY',
    statusBadgeClass: 'bg-gold-primary text-[#1A0709]',
    img: '/Images/Shashtika_Grand_Entrance_Arch.jpg',
    cadLabel: '40FT ASPHALT INFRA',
    shortSpecs: '40ft Tar Roads • Solar Lights',
    totalPlots: 'All 3 Regional Townships',
    roadWidth: '40 FT, 33 FT, 30 FT & 28 FT Heavy Tar Roads',
    plotSizes: 'Grand Entrance Arch & Kerb Conduits',
    approval: 'DTCP Sanctioned Layout Specifications',
    price: 'Built-in Township Infrastructure',
    highlights: 'Heavy-duty asphalt tar roads laid on stone base, underground stormwater drainage conduits, automatic solar LED streetlights, and signature grand entrance arch with security cabin.',
    description: 'Every SHASHTIKA gated township is engineered with long-lasting black tar roads, pre-cast concrete kerb drainage, dedicated TANGEDCO power transformers, and signature architectural entrance arches.'
  },
  {
    id: 'proj-villas',
    category: 'villas',
    categoryBadge: 'LUXURY VILLAS',
    verticalLabel: 'CUSTOM LUXURY VILLAS',
    title: 'Turnkey Luxury Villa Construction',
    modalTitle: 'SHASHTIKA CUSTOM LUXURY VILLAS',
    location: 'Kovilpalayam & Siruvani Mountain View Corridors',
    locationTag: 'TURNKEY CONSTRUCTION',
    tag: 'CUSTOM ARCHITECTURAL ELEVATIONS',
    status: 'ORDERS OPEN',
    modalStatus: 'TURNKEY HOMES',
    statusBadgeClass: 'bg-gold-primary text-[#1A0709]',
    img: '/Images/Shashtika_Luxury_Pool_Villa.jpg',
    cadLabel: '3D VILLA ELEVATION',
    shortSpecs: 'Turnkey Construction • 3D Design',
    totalPlots: 'Custom Villa Plots Across Layouts',
    roadWidth: '40 FT & 30 FT Asphalt Avenues',
    plotSizes: '2.5 to 10.0+ Cents',
    approval: 'DTCP Approved & Building Sanction',
    price: 'Custom Estimates (Plot + Construction)',
    highlights: 'Turnkey villa construction by SHASHTIKA in-house civil engineering team, 100% Vastu compliance, premium teakwood woodwork, branded fixtures, and panoramic Western Ghats backdrop.',
    description: 'Turnkey custom architectural villa construction service on your chosen SHASHTIKA plot. From 3D elevation planning and foundation to complete handover with 10-year structural warranty.'
  },
  {
    id: 'proj-delivered',
    category: 'completed',
    categoryBadge: 'DELIVERED',
    verticalLabel: 'SPOT REGISTRATION & PATTA',
    title: 'Demarcated Plots & Patta Handover',
    modalTitle: '100% SPOT REGISTRATION & PATTA HANDOVER',
    location: 'Anaimalai & Coimbatore Sub-Registrar Offices',
    locationTag: 'LEGAL CERTAINTY & DELIVERED',
    tag: '25+ YEARS OF HERITAGE & TRUST',
    status: '100% DELIVERED',
    modalStatus: 'INSTANT PATTA HANDOVER',
    statusBadgeClass: 'bg-[#C6A15B] text-[#1A0709]',
    img: '/Images/Shashtika_Plot_Milestone_Avenue.jpg',
    cadLabel: 'LEGAL TITLE WARRANTY',
    shortSpecs: '30-Yr Legal Search • Spot Patta',
    totalPlots: 'Over 1,750+ Plots Delivered Since 1999',
    roadWidth: 'Numbered Concrete Boundary Stones',
    plotSizes: 'Demarcated Corner Stones On All 4 Corners',
    approval: '100% Dispute-Free Legal Title Warranty',
    price: 'Complete Legal & Patta Support',
    highlights: '30+ years clean parent deed & Encumbrance Certificate (EC) audit, zero mortgages, numbered concrete boundary stones planted on all 4 corners, spot registration at SRO, and individual Patta transfer.',
    description: 'Backed by 25+ years of trust since 1999, SHASHTIKA delivers dispute-free ownership. We assist you with complete documentation, bank loan support up to 80%, hassle-free registration, and Patta in your name.'
  }
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeCardId, setActiveCardId] = useState(null);
  const [selectedModalProject, setSelectedModalProject] = useState(null);

  // Photo Gallery Template State & Real-Time Sync with Admin Uploads & Edits
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [allGalleryImages, setAllGalleryImages] = useState(() => loadMasterGalleryImages());

  useEffect(() => {
    const handleGallerySync = () => {
      setAllGalleryImages(loadMasterGalleryImages());
    };
    window.addEventListener('shashtika_gallery_updated', handleGallerySync);
    window.addEventListener('storage', handleGallerySync);
    return () => {
      window.removeEventListener('shashtika_gallery_updated', handleGallerySync);
      window.removeEventListener('storage', handleGallerySync);
    };
  }, []);

  // Keyboard navigation for Lightbox and Project Modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedModalProject(null);
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && lightboxIndex !== null) {
        setLightboxIndex((prev) => (prev + 1) % allGalleryImages.length);
      } else if (e.key === 'ArrowLeft' && lightboxIndex !== null) {
        setLightboxIndex((prev) => (prev - 1 + allGalleryImages.length) % allGalleryImages.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, allGalleryImages.length]);

  // Map Admin-added photos into CLASSIFY PROJECTS cards so all details show immediately
  const mapCategoryToFilter = (catSlug = '', catLabel = '') => {
    const combined = `${catSlug} ${catLabel}`.toLowerCase();
    if (/villa|luxury|house|club/.test(combined)) return 'villas';
    if (/handover|delivered|patta|completed/.test(combined)) return 'completed';
    if (/arch|road|infra|construction|park|solar/.test(combined)) return 'infra';
    return 'plotted';
  };

  const customAddedPhotos = useMemo(() => {
    return (Array.isArray(allGalleryImages) ? allGalleryImages : []).filter((img) => img && img.isCustom);
  }, [allGalleryImages]);

  const combinedProjects = useMemo(() => {
    const mappedCustom = customAddedPhotos.map((item) => {
      const cat = mapCategoryToFilter(item.category, item.categoryLabel);
      const badge = (item.categoryLabel || 'SITE UPDATE').toUpperCase();
      return {
        id: `custom-${item.id}`,
        category: cat,
        categoryBadge: badge,
        verticalLabel: badge,
        title: item.title || 'New Site Development',
        modalTitle: item.title || 'New Site Development',
        location: item.location || 'Coimbatore & Pollachi Corridors',
        locationTag: (item.location || 'SHASHTIKA SITE UPDATE').toUpperCase(),
        tag: badge,
        status: item.dateAdded ? `ADDED ${item.dateAdded.toUpperCase()}` : 'NEW UPDATE',
        modalStatus: badge,
        statusBadgeClass: 'bg-gold-primary text-[#1A0709]',
        img: item.src,
        cadLabel: badge,
        shortSpecs: `${badge} • ${item.location || 'Site Update'}`,
        totalPlots: 'SHASHTIKA Development Update',
        roadWidth: 'DTCP Engineered Infrastructure',
        plotSizes: 'Verified Layout Specification',
        approval: '100% DTCP & Clear Parent Title',
        price: 'Direct Developer Pricing',
        highlights: item.desc || 'Latest site development photograph uploaded by the SHASHTIKA engineering team.',
        description: item.desc || 'Latest site development photograph uploaded by the SHASHTIKA engineering team.'
      };
    });
    return [...mappedCustom, ...galleryProjects];
  }, [customAddedPhotos]);

  const filteredProjects = combinedProjects.filter(p => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter || (p.categories && p.categories.includes(activeFilter));
  });

  const handleCardClick = (proj) => {
    if (window.innerWidth <= 900) {
      if (activeCardId === proj.id) {
        setSelectedModalProject(proj);
      } else {
        setActiveCardId(proj.id);
      }
    } else {
      setSelectedModalProject(proj);
    }
  };

  const openLightboxByImgId = (imgId) => {
    const index = allGalleryImages.findIndex((item) => item.id === imgId);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  return (
    <div className="gallery-page-container bg-[#F8F3EA] min-h-screen text-[#1A0709]">
      {/* =========================================================================
          HERO COMPACT SECTION (100% VIEWPORT SCREEN FIT MATCHING HOME HERO)
          ========================================================================= */}
      <section className="gallery-hero-compact hero-100vh-section">
        {/* Full Edge-to-Edge Entrance Arch Background Image */}
        <div className="gallery-hero-bg-img" />

        {/* Rich Luxury Dark Vignette Overlay */}
        <div className="gallery-hero-fade" />

        {/* Main Container - Exact matching max-w-[1320px] and alignment as Plot Hero */}
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 w-full flex flex-col justify-center h-full relative z-[3] flex-1">
          <div className="hero-fit-content">
            <h1 className="hero-headline">
              <span className="gold-hero-badge">OUR PORTFOLIO</span>
              <br />
              <span className="home-hero-title-line" style={{ color: '#E5D2A6' }}>REAL ESTATE</span>
              <br />
              <span className="home-hero-title-line" style={{ color: '#E5D2A6' }}>DEVELOPMENTS</span>
            </h1>

            <div className="flex flex-wrap items-center gap-4 mt-6">
              <a
                href="#gallery-grid-section"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('gallery-grid-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-gold-primary text-espresso-950 font-mono text-[0.78rem] font-extrabold tracking-[1.5px] border border-gold-light hover:bg-gold-light transition-all shadow-[0_6px_20px_rgba(0,0,0,0.4)] cursor-pointer"
              >
                EXPLORE GALLERY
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

          {/* FULL WIDTH ANIMATED EDITORIAL STATISTICS BANNER (DESKTOP) */}
          <div className="hero-stats-banner desktop-hero-stats" style={{ maxWidth: '680px', gridTemplateColumns: 'repeat(4, 1fr)', marginTop: '28px' }}>
            <div className="stat-card">
              <span className="stat-number">24</span>
              <span className="stat-label">Master Layouts</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">1750+</span>
              <span className="stat-label">DTCP Plots</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">40 FT</span>
              <span className="stat-label">Asphalt Roads</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">100%</span>
              <span className="stat-label">Legal Clear</span>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE GALLERY STATS (Brought down below hero image on mobile view alone) */}
      <div className="mobile-hero-stats-section mobile-gallery-stats">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="hero-stats-banner mobile-hero-stats mobile-gallery-stats-grid">
            <div className="stat-card">
              <span className="stat-number">24</span>
              <span className="stat-label">Master Layouts</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">1750+</span>
              <span className="stat-label">DTCP Plots</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">40 FT</span>
              <span className="stat-label">Asphalt Roads</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">100%</span>
              <span className="stat-label">Legal Clear</span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          GALLERY GRID & CLASSIFYING FILTER SECTION
          ========================================================================= */}
      <section className="py-16 md:py-20" id="gallery-grid-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* CLASSIFYING FILTER BAR */}
          <div className="gallery-filter-bar">
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--gold-antique)',
              fontWeight: 700,
              letterSpacing: '1.5px',
              marginRight: '8px'
            }}>
              CLASSIFY PROJECTS:
            </span>
            <button
              onClick={() => { setActiveFilter('all'); setActiveCardId(null); }}
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            >
              ALL PROJECTS ({combinedProjects.length})
            </button>
            <button
              onClick={() => { setActiveFilter('plotted'); setActiveCardId(null); }}
              className={`filter-btn ${activeFilter === 'plotted' ? 'active' : ''}`}
            >
              PLOTTED LAYOUTS
            </button>
            <button
              onClick={() => { setActiveFilter('villas'); setActiveCardId(null); }}
              className={`filter-btn ${activeFilter === 'villas' ? 'active' : ''}`}
            >
              LUXURY VILLAS
            </button>
            <button
              onClick={() => { setActiveFilter('infra'); setActiveCardId(null); }}
              className={`filter-btn ${activeFilter === 'infra' ? 'active' : ''}`}
            >
              INFRASTRUCTURE
            </button>
            <button
              onClick={() => { setActiveFilter('completed'); setActiveCardId(null); }}
              className={`filter-btn ${activeFilter === 'completed' ? 'active' : ''}`}
            >
              DELIVERED
            </button>
          </div>

          {/* UIVERSE-INSPIRED ACCORDION EXPANDING CARDS ENGINE */}
          <div
            className="gallery-grid"
            onMouseLeave={() => setActiveCardId(null)}
          >
            {filteredProjects.map((proj) => {
              const isActive = activeCardId === proj.id;
              return (
                <div
                  key={proj.id}
                  className={`gallery-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleCardClick(proj)}
                  onMouseEnter={() => {
                    if (window.innerWidth > 900) setActiveCardId(proj.id);
                  }}
                >
                  {/* Collapsed Vertical Running Label */}
                  <div className="gallery-vertical-label">
                    <span>{proj.verticalLabel}</span>
                  </div>

                  {/* Dedicated Image Container */}
                  <div className="gallery-item-img-wrap">
                    <img src={proj.img} alt={proj.title} loading="lazy" />
                  </div>

                  {/* Card Bottom Body */}
                  <div className="gallery-card-body">
                    <div>
                      <span className="architectural-tag">
                        — {proj.locationTag} —
                      </span>
                      <h4>{proj.title}</h4>
                    </div>
                    <div className="gallery-card-specs-footer">
                      <span>{proj.shortSpecs}</span>
                      <span className="specs-action">CLICK View Specs →</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CONTINUOUS SCROLLING REEL & INTERACTIVE PHOTO GALLERY TEMPLATE
          ========================================================================= */}
      <section className="py-16 md:py-24 bg-[#FFFDF9]" style={{ borderTop: '1px solid var(--gold-border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="architectural-tag">VISUAL ARCHIVE &amp; LIVE SITE REEL</span>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.5rem, 2.3vw, 2.2rem)',
              color: '#1A0709',
              marginTop: '6px',
              marginBottom: '4px',
              fontWeight: 800,
              letterSpacing: '0.5px'
            }}>
              PROJECT DEVELOPMENTS &amp; PHOTO GALLERY
            </h2>
          </div>

          {/* RECENTLY ADDED ADMIN SITE PHOTOS & DETAILS (WHEN UPLOADED IN ADMIN) */}
          {customAddedPhotos.length > 0 && (
            <div className="mb-10">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="font-mono text-xs font-bold tracking-wider text-gold-antique uppercase">
                  NEWLY ADDED SITE DEVELOPMENTS ({customAddedPhotos.length})
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {customAddedPhotos.map((item) => (
                  <div
                    key={`added-detail-${item.id}`}
                    onClick={() => openLightboxByImgId(item.id)}
                    className="bg-white border border-gold-border/70 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-gold-primary transition-all cursor-pointer flex flex-col"
                  >
                    <div className="h-44 sm:h-48 overflow-hidden bg-espresso-950">
                      <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="px-2 py-0.5 rounded bg-[#FAF4EB] border border-gold-border/60 font-mono text-[10px] font-bold text-[#8C6B28] uppercase">
                            {item.categoryLabel || 'SITE UPDATE'}
                          </span>
                          {item.dateAdded && (
                            <span className="font-mono text-[10px] text-espresso-600">
                              {item.dateAdded}
                            </span>
                          )}
                        </div>
                        <h3 className="font-heading font-extrabold text-sm sm:text-base text-[#1A0709] leading-snug mb-1">
                          {item.title}
                        </h3>
                        <p className="font-body text-xs text-[#521D24] leading-relaxed mb-2">
                          {item.desc}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-gold-border/30 font-mono text-[10.5px] text-gold-antique flex items-center gap-1.5">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                        </svg>
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CONTINUOUS DUAL-TRACK AUTO-SCROLLING MARQUEE REEL */}
          <div className="mb-14">
            <div className="flex justify-end mb-3 px-1">
              <span className="font-mono text-[11px] sm:text-xs text-espresso-600">
                Click any image to enlarge
              </span>
            </div>

            {/* Scrolling Track 1 (Moves Left) */}
            <div className="gallery-marquee-container mb-4">
              <div className="gallery-marquee-track-left">
                {(() => {
                  const half = Math.ceil(allGalleryImages.length / 2);
                  const firstHalf = allGalleryImages.slice(0, half);
                  return [...firstHalf, ...firstHalf].map((item, idx) => (
                    <div
                      key={`track1-${item.id}-${idx}`}
                      className="gallery-marquee-card"
                      onClick={() => openLightboxByImgId(item.id)}
                    >
                      <img src={item.src} alt={item.title} loading="lazy" />
                      <div className="gallery-marquee-zoom-btn">+</div>
                    </div>
                  ));
                })()}
              </div>
            </div>

            {/* Scrolling Track 2 (Moves Right) */}
            <div className="gallery-marquee-container">
              <div className="gallery-marquee-track-right">
                {(() => {
                  const half = Math.ceil(allGalleryImages.length / 2);
                  const secondHalf = allGalleryImages.slice(half);
                  return [...secondHalf, ...secondHalf].map((item, idx) => (
                    <div
                      key={`track2-${item.id}-${idx}`}
                      className="gallery-marquee-card"
                      onClick={() => openLightboxByImgId(item.id)}
                    >
                      <img src={item.src} alt={item.title} loading="lazy" />
                      <div className="gallery-marquee-zoom-btn">+</div>
                    </div>
                  ));
                })()}
              </div>
            </div>
          </div>

          {/* CALL TO ACTION BANNER */}
          <div className="workflow-cta-banner mt-16 bg-gradient-to-r from-[#1A0709] via-[#2D0E12] to-[#1A0709] border border-gold-primary rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.45rem', color: '#FFFDF7', marginBottom: '6px', fontWeight: 700 }}>
                EXPLORE VERIFIED RESIDENTIAL PLOT LAYOUTS
              </h4>
              <p style={{ color: '#E5D2A6', fontSize: '0.92rem' }}>
                View complete DTCP approved layout blueprints, individual plot dimensions, and real-time availability across Coimbatore &amp; Pollachi.
              </p>
            </div>
            <a href="#plots" className="btn-gold whitespace-nowrap">
              VIEW MASTER PLAN BLUEPRINTS
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FULL-SCREEN HIGH-RESOLUTION LIGHTBOX MODAL
          ========================================================================= */}
      {lightboxIndex !== null && allGalleryImages[lightboxIndex] && (
        <div
          className="gallery-lightbox-overlay"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#1A0709] rounded-2xl border-2 border-gold-primary shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Navigation & Close */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gold-primary/30 bg-[#100405] text-cream">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-[#1A0709] text-gold-light border border-gold-primary/50 shadow-xs">
                  {allGalleryImages[lightboxIndex].categoryLabel}
                </span>
                <span className="font-mono text-xs text-gold-light/80">
                  {lightboxIndex + 1} / {allGalleryImages.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev - 1 + allGalleryImages.length) % allGalleryImages.length);
                  }}
                  className="w-8 h-8 rounded-full border border-gold-border/40 text-cream hover:bg-gold-primary hover:text-espresso-950 flex items-center justify-center transition-all cursor-pointer font-bold"
                  title="Previous (Left Arrow)"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev + 1) % allGalleryImages.length);
                  }}
                  className="w-8 h-8 rounded-full border border-gold-border/40 text-cream hover:bg-gold-primary hover:text-espresso-950 flex items-center justify-center transition-all cursor-pointer font-bold"
                  title="Next (Right Arrow)"
                >
                  →
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="w-8 h-8 rounded-full border border-gold-primary text-gold-light hover:bg-gold-primary hover:text-espresso-950 flex items-center justify-center text-lg font-bold transition-all ml-2 cursor-pointer"
                  title="Close (Esc)"
                >
                  &times;
                </button>
              </div>
            </div>

            {/* Lightbox Center Image Wrap */}
            <div className="relative bg-black flex items-center justify-center overflow-hidden flex-1 min-h-[300px] max-h-[60vh]">
              <img
                src={allGalleryImages[lightboxIndex].src}
                alt={allGalleryImages[lightboxIndex].title}
                className="max-h-[60vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>

            {/* Bottom Caption & Action Footer */}
            <div className="p-4 sm:p-5 bg-gradient-to-b from-[#1A0709] to-[#100405] border-t border-gold-primary/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-cream leading-snug">
                  {allGalleryImages[lightboxIndex].title}
                </h3>
                <p className="font-body text-xs text-gold-light/80 mt-1 max-w-xl">
                  {allGalleryImages[lightboxIndex].desc}
                </p>
                <span className="font-mono text-xs text-gold-antique mt-1 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-gold-primary shrink-0"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {allGalleryImages[lightboxIndex].location}
                </span>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <a
                  href={`https://wa.me/919363599754?text=${encodeURIComponent(`Hello SHASHTIKA, I am enquiring about photograph: "${allGalleryImages[lightboxIndex].title}" (${allGalleryImages[lightboxIndex].location}). Please share more project details.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-[#1A0709] hover:bg-[#2D0E12] text-[#E5D2A6] hover:text-white border border-[#C6A15B] font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer whitespace-nowrap"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-[#C6A15B]">
                    <path d="M12.031 0C5.385 0 0 5.386 0 12.031c0 2.124.553 4.197 1.604 6.02L0 24l6.155-1.614A11.968 11.968 0 0 0 12.03 24c6.645 0 12.03-5.385 12.03-12.031C24.06 5.386 18.675 0 12.031 0zm.012 22.012c-1.808 0-3.585-.486-5.143-1.408l-.369-.219-3.817 1.001 1.019-3.721-.241-.383A9.99 9.99 0 0 1 2.012 12.03c0-5.524 4.496-10.02 10.031-10.02 5.524 0 10.02 4.496 10.02 10.02 0 5.536-4.496 10.012-10.02 10.012zm5.503-7.519c-.302-.152-1.785-.881-2.062-.981-.277-.101-.479-.152-.68.152-.202.302-.782.981-.959 1.183-.176.201-.353.226-.655.075-1.745-.875-2.894-1.559-4.04-3.535-.302-.52.302-.482.864-1.608.101-.201.05-.378-.025-.529-.075-.152-.68-1.636-.932-2.24-.244-.588-.493-.508-.68-.518-.176-.009-.378-.009-.58-.009-.201 0-.528.075-.804.378-.277.302-1.057 1.032-1.057 2.518 0 1.486 1.082 2.92 1.233 3.122.151.201 2.128 3.25 5.156 4.558 2.164.935 2.809.845 3.791.7.636-.094 1.785-.73 2.037-1.435.252-.705.252-1.309.176-1.435-.076-.125-.278-.201-.58-.352z" />
                  </svg>
                  <span>WHATSAPP ENQUIRY</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          INTERACTIVE PROJECT DETAIL MODAL POPUP
          ========================================================================= */}
      {selectedModalProject && (
        <div
          className={`project-modal-overlay open`}
          onClick={(e) => {
            if (e.target.classList.contains('project-modal-overlay')) {
              setSelectedModalProject(null);
            }
          }}
        >
          <div className="project-modal-card">
            {/* Close Button */}
            <button
              className="project-modal-close"
              onClick={() => setSelectedModalProject(null)}
              aria-label="Close Modal"
            >
              &times;
            </button>

            {/* Modal Image with Status Badge */}
            <div className="project-modal-img-wrap">
              <img src={selectedModalProject.img} alt={selectedModalProject.title} />
              <div className="project-modal-badge">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded bg-gold-primary text-[#1A0709]">
                  {selectedModalProject.modalStatus}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="project-modal-body">
              <span className="architectural-tag">
                {selectedModalProject.tag}
              </span>
              <h2 className="project-modal-title">
                {selectedModalProject.modalTitle}
              </h2>
              <p className="project-modal-location">
                {selectedModalProject.location}
              </p>

              <p className="project-modal-desc">
                {selectedModalProject.description}
              </p>

              {/* Specification Grid */}
              <div className="project-spec-grid">
                <div className="project-spec-item">
                  <span className="project-spec-label">TOTAL PLOTS</span>
                  <span className="project-spec-val">{selectedModalProject.totalPlots}</span>
                </div>
                <div className="project-spec-item">
                  <span className="project-spec-label">ROAD WIDTHS</span>
                  <span className="project-spec-val">{selectedModalProject.roadWidth}</span>
                </div>
                <div className="project-spec-item">
                  <span className="project-spec-label">PLOT SIZES</span>
                  <span className="project-spec-val">{selectedModalProject.plotSizes}</span>
                </div>
                <div className="project-spec-item">
                  <span className="project-spec-label">APPROVAL STATUS</span>
                  <span className="project-spec-val">{selectedModalProject.approval}</span>
                </div>
                <div className="project-spec-item">
                  <span className="project-spec-label">PRICING</span>
                  <span className="project-spec-val text-gold-antique">{selectedModalProject.price}</span>
                </div>
              </div>

              {/* Project Highlights Callout Box */}
              <div className="project-modal-highlights-box">
                <strong style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--gold-antique)',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '4px'
                }}>
                  PROJECT HIGHLIGHTS
                </strong>
                <p style={{ lineHeight: '1.55', color: '#1A0709' }}>
                  {selectedModalProject.highlights}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#plots"
                  className="btn-primary"
                  onClick={() => setSelectedModalProject(null)}
                >
                  EXPLORE MASTER MAP
                </a>
                <a
                  href={`https://wa.me/919363599754?text=${encodeURIComponent(`Hello SHASHTIKA, I would like to enquire about ${selectedModalProject.modalTitle} (${selectedModalProject.location})`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold inline-flex items-center justify-center gap-2"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                    <path d="M12.031 0C5.385 0 0 5.386 0 12.031c0 2.124.553 4.197 1.604 6.02L0 24l6.155-1.614A11.968 11.968 0 0 0 12.03 24c6.645 0 12.03-5.385 12.03-12.031C24.06 5.386 18.675 0 12.031 0zm.012 22.012c-1.808 0-3.585-.486-5.143-1.408l-.369-.219-3.817 1.001 1.019-3.721-.241-.383A9.99 9.99 0 0 1 2.012 12.03c0-5.524 4.496-10.02 10.031-10.02 5.524 0 10.02 4.496 10.02 10.02 0 5.536-4.496 10.012-10.02 10.012zm5.503-7.519c-.302-.152-1.785-.881-2.062-.981-.277-.101-.479-.152-.68.152-.202.302-.782.981-.959 1.183-.176.201-.353.226-.655.075-1.745-.875-2.894-1.559-4.04-3.535-.302-.52.302-.482.864-1.608.101-.201.05-.378-.025-.529-.075-.152-.68-1.636-.932-2.24-.244-.588-.493-.508-.68-.518-.176-.009-.378-.009-.58-.009-.201 0-.528.075-.804.378-.277.302-1.057 1.032-1.057 2.518 0 1.486 1.082 2.92 1.233 3.122.151.201 2.128 3.25 5.156 4.558 2.164.935 2.809.845 3.791.7.636-.094 1.785-.73 2.037-1.435.252-.705.252-1.309.176-1.435-.076-.125-.278-.201-.58-.352z" />
                  </svg>
                  <span>WHATSAPP ENQUIRY →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
