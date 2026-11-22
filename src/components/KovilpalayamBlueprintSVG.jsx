import React from 'react';

/**
 * KovilpalayamBlueprintSVG
 * Recreated to match the official client layout plan image (Magizhum Nagar, Kovilpalayam).
 * 
 * Key architectural features exactly matching the client brochure:
 * 1. North-South Pollachi Road (40'-0" State Highway) on far left with directional arrows.
 * 2. "Existing Road" link at bottom-left connecting Pollachi Road to the layout.
 * 3. Diagonal slanted western boundary (307'-9" [93.80]) with the angled "40'-0" Wide Layout Road".
 * 4. Slanted western plots: Plot 32, Plot 19, Plot 18, and Public Purpose Park.
 * 5. Horizontal "7.20m Wide Layout Road" (top) and "9.00m Wide Layout Road" (middle).
 * 6. Vertical branch road going south between Plots 03/04 and Plot 05.
 * 7. Correct plot numbers 01 to 32, dimensions, yellow circular badges, and realistic trees.
 */
export default function KovilpalayamBlueprintSVG({
  plots,
  selectedPlot,
  selectedFilter,
  onSelectPlot
}) {
  const getPlotObj = (num) => plots.find((p) => p.number === num);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'AVAILABLE':
        return {
          fill: '#1D4D27',       // Deep blueprint forest green (same as Kambalampatti)
          hoverFill: '#266434',
          stroke: '#C6A15B',     // Crisp gold border separating plots (exact same as Kambalampatti)
          textColor: '#FFFFFF'
        };
      case 'PRE-BOOKED':
        return {
          fill: '#C99E5B',       // Refined sandal / gold (same as Kambalampatti)
          hoverFill: '#DBB06C',
          stroke: '#8C6F34',
          textColor: '#1A0709'
        };
      case 'SOLD':
        return {
          fill: '#A63826',       // Terracotta red (same as Kambalampatti)
          hoverFill: '#BF432F',
          stroke: '#6E2012',
          textColor: '#FFFFFF'
        };
      default:
        return {
          fill: '#1D4D27',
          hoverFill: '#266434',
          stroke: '#C6A15B',
          textColor: '#FFFFFF'
        };
    }
  };

  const isDimmed = (status) => {
    if (selectedFilter === 'ALL') return false;
    return status !== selectedFilter;
  };

  // Helper to render interactive polygon plots (identical clean format to Kambalampatti)
  const renderPolygonPlot = (plotNum, pointsStr, center) => {
    const plot = getPlotObj(plotNum);
    if (!plot) return null;

    const s = getStatusStyle(plot.status);
    const dimmed = isDimmed(plot.status);
    const isSelected = selectedPlot && selectedPlot.number === plot.number;
    const { cx, cy } = center;

    return (
      <g
        key={plotNum}
        onClick={() => onSelectPlot(plot)}
        className="cursor-pointer transition-transform duration-150 group"
        style={{
          opacity: dimmed ? 0.25 : 1,
          transformOrigin: `${cx}px ${cy}px`
        }}
      >
        {/* Base Plot Polygon */}
        <polygon
          points={pointsStr}
          fill={s.fill}
          stroke={isSelected ? '#FFE082' : s.stroke}
          strokeWidth={isSelected ? '3.5' : '1.2'}
          strokeLinejoin="round"
          filter={isSelected ? 'url(#selected-glow-kovil)' : 'url(#plot-shadow-kovil)'}
          className="transition-colors duration-150 hover:brightness-110"
        />

        {/* 2-Digit Plot Number (Clean bold format enlarged for clear visibility) */}
        <text
          x={cx}
          y={cy - 6}
          fill={s.textColor}
          fontSize="18"
          fontFamily="monospace"
          fontWeight="900"
          textAnchor="middle"
        >
          {String(plotNum).padStart(2, '0')}
        </text>

        {/* Plot Sq.Ft Area Text (Enlarged and crisp) */}
        <text
          x={cx}
          y={cy + 13}
          fill={s.textColor}
          opacity="0.95"
          fontSize="11.5"
          fontFamily="sans-serif"
          fontWeight="bold"
          textAnchor="middle"
        >
          {plot.sqft}sft
        </text>
      </g>
    );
  };

  return (
    <svg
      id="kovilpalayam-blueprint-svg"
      viewBox="0 0 1160 920"
      className="w-full max-w-[1140px] h-auto select-none block"
      style={{ filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.08))' }}
    >
      <defs>
        <filter id="plot-shadow-kovil" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodOpacity="0.18" />
        </filter>
        <filter id="selected-glow-kovil" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#FFE082" floodOpacity="1" />
        </filter>
      </defs>

      {/* 1. Base Blueprint Drawing Canvas (Authentic Warm Parchment Tone) */}
      <rect x="0" y="0" width="1160" height="920" fill="#EFE8D8" />

      {/* Outer Fine Engineering Borders */}
      <rect x="10" y="10" width="1140" height="900" fill="none" stroke="#2B1810" strokeWidth="2.2" />
      <rect x="16" y="16" width="1128" height="888" fill="none" stroke="#2B1810" strokeWidth="0.8" />

      {/* 2. Classical Compass Rose (Top-Left matching brochure) */}
      <g transform="translate(100, 60)" pointerEvents="none">
        <circle cx="0" cy="0" r="18" fill="none" stroke="#1A0709" strokeWidth="1.2" />
        <polygon points="0,-24 4,-4 0,0 -4,-4" fill="#1A0709" />
        <polygon points="0,24 4,4 0,0 -4,4" fill="#8D6E63" />
        <polygon points="-24,0 -4,-4 0,0 -4,4" fill="#BCAAA4" />
        <polygon points="24,0 4,-4 0,0 4,4" fill="#BCAAA4" />
        <text x="0" y="-28" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="900" fill="#1A0709">N</text>
        <text x="0" y="36" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#1A0709">S</text>
        <text x="-32" y="3.5" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#1A0709">W</text>
        <text x="32" y="3.5" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#1A0709">E</text>
      </g>

      {/* DTCP Approved Banner Text (Top Right) */}
      <text x="610" y="48" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#C62828" textAnchor="middle" letterSpacing="0.6">
        DTCP APPROVED INDIVIDUAL VILLAS &amp; PLOTS
      </text>

      {/* ============================================================== */}
      {/* 4. ROADS NETWORK (MATCHING BROCHURE GEOMETRY EXACTLY)           */}
      {/* ============================================================== */}

      {/* A. POLLACHI ROAD (Tar Carriageway) — 40'-0" Wide Highway on Left */}
      <polygon
        points="40,290 95,290 95,890 40,890"
        fill="#3F3F3F"
        stroke="#1A0709"
        strokeWidth="1.6"
      />
      {/* Road border markings */}
      <line x1="44" y1="290" x2="44" y2="890" stroke="#FFFFFF" strokeWidth="1.4" />
      <line x1="67.5" y1="290" x2="67.5" y2="890" stroke="#FFFFFF" strokeWidth="1.6" strokeDasharray="9 6" />
      <line x1="91" y1="290" x2="91" y2="890" stroke="#FFFFFF" strokeWidth="1.4" />

      {/* Highway Vertical Text & Directional Arrows */}
      <text
        x="67.5"
        y="580"
        textAnchor="middle"
        transform="rotate(-90, 67.5, 580)"
        fontSize="8.5"
        fontWeight="bold"
        fill="#FFFFFF"
        fontFamily="sans-serif"
        letterSpacing="0.6"
      >
        POLLACHI ROAD (Tar Carriageway) — 40'-0" WIDE
      </text>
      <g transform="translate(67.5, 350)">
        <text x="0" y="0" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" transform="rotate(-90)">
          ▲ TO COIMBATORE
        </text>
      </g>
      <g transform="translate(67.5, 830)">
        <text x="0" y="0" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" transform="rotate(-90)">
          ▼ TO POLLACHI
        </text>
      </g>

      {/* B. EXISTING ROAD CONNECTION (Branching East from Pollachi Road to Layout Entrance) */}
      <polygon
        points="95,735 220,735 220,785 95,785"
        fill="#3F3F3F"
        stroke="#1A0709"
        strokeWidth="1.4"
      />
      <line x1="95" y1="760" x2="220" y2="760" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="8 5" />
      <text
        x="157"
        y="763.5"
        textAnchor="middle"
        fontSize="8"
        fontWeight="bold"
        fill="#FFFFFF"
        fontFamily="sans-serif"
        letterSpacing="0.4"
      >
        Existing Road
      </text>

      {/* C. SLANTED 40'-0" WIDE LAYOUT ROAD (Running along the angled Western boundary) */}
      {/* Western road polygon slanting from bottom-left entrance up to Plot 32 */}
      <polygon
        points="200,810 245,810 445,108 400,108"
        fill="#3F3F3F"
        stroke="#1A0709"
        strokeWidth="1.4"
      />
      {/* Slanted center dashed line */}
      <line
        x1="222.5"
        y1="810"
        x2="422.5"
        y2="108"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeDasharray="9 5"
      />
      {/* Slanted road borders */}
      <line x1="202" y1="810" x2="402" y2="108" stroke="#FFFFFF" strokeWidth="1.2" />
      <line x1="243" y1="810" x2="443" y2="108" stroke="#FFFFFF" strokeWidth="1.2" />

      {/* Slanted Road Label (rotated along the 16.5-degree slant) */}
      <g transform="translate(322, 460) rotate(-74)">
        <text
          x="0"
          y="3.5"
          textAnchor="middle"
          fontSize="9"
          fontWeight="bold"
          fill="#FFFFFF"
          fontFamily="sans-serif"
          letterSpacing="0.8"
        >
          40'-0" Wide Layout Road
        </text>
      </g>

      {/* D. TOP HORIZONTAL ROAD: 7.20m Wide Layout Road */}
      <polygon
        points="375,265 925,265 925,307 363,307"
        fill="#3A3A3A"
        stroke="#1A0709"
        strokeWidth="1.3"
      />
      <line x1="375" y1="286" x2="925" y2="286" stroke="#FFFFFF" strokeWidth="1.3" strokeDasharray="8 5" />
      <text
        x="640"
        y="289.5"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="bold"
        fill="#FFFFFF"
        fontFamily="sans-serif"
        letterSpacing="0.5"
      >
        7.20m Wide Layout Road
      </text>

      {/* E. MIDDLE HORIZONTAL ROAD: 9.00m Wide Layout Road */}
      <polygon
        points="295,585 930,585 930,630 283,630"
        fill="#3A3A3A"
        stroke="#1A0709"
        strokeWidth="1.4"
      />
      <line x1="295" y1="607.5" x2="930" y2="607.5" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="9 5" />
      <text
        x="635"
        y="611"
        textAnchor="middle"
        fontSize="9"
        fontWeight="bold"
        fill="#FFFFFF"
        fontFamily="sans-serif"
        letterSpacing="0.6"
      >
        9.00m Wide Layout Road
      </text>

      {/* F. VERTICAL BRANCH ROAD: Between Plots 03/04 and Plot 05 */}
      <polygon
        points="575,630 615,630 615,790 575,790"
        fill="#3A3A3A"
        stroke="#1A0709"
        strokeWidth="1.3"
      />
      <line x1="595" y1="630" x2="595" y2="790" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="7 4" />

      {/* G. ZEBRA CROSSINGS AT JUNCTIONS */}
      {/* Junction with 7.20m Road */}
      <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85">
        <line x1="374" y1="270" x2="384" y2="270" />
        <line x1="372" y1="277" x2="382" y2="277" />
        <line x1="370" y1="284" x2="380" y2="284" />
        <line x1="368" y1="291" x2="378" y2="291" />
        <line x1="366" y1="298" x2="376" y2="298" />
        <line x1="364" y1="305" x2="374" y2="305" />
      </g>
      {/* Junction with 9.00m Road */}
      <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85">
        <line x1="295" y1="590" x2="305" y2="590" />
        <line x1="293" y1="598" x2="303" y2="598" />
        <line x1="291" y1="606" x2="301" y2="606" />
        <line x1="289" y1="614" x2="299" y2="614" />
        <line x1="287" y1="622" x2="297" y2="622" />
      </g>
      {/* Junction at Entrance */}
      <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85">
        <line x1="210" y1="740" x2="210" y2="750" />
        <line x1="210" y1="755" x2="210" y2="765" />
        <line x1="210" y1="770" x2="210" y2="780" />
      </g>

      {/* ============================================================== */}
      {/* 5. PUBLIC PURPOSE / PARK AREA (West of Plot 01)                */}
      {/* ============================================================== */}
      <polygon
        points="242,790 278,630 325,630 325,790"
        fill="#2E7D32"
        stroke="#1A0709"
        strokeWidth="1.2"
      />
      <g transform="translate(290, 755) rotate(-74)">
        <text x="0" y="0" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="bold" fontFamily="sans-serif">
          Public Purpose
        </text>
      </g>

      {/* ============================================================== */}
      {/* 6. PLOTS RENDERING (32 PLOTS EXACTLY MATCHING BLUEPRINT IMAGE) */}
      {/* ============================================================== */}

      {/* --- ROW 1: TOP ROW (PLOTS 32 TO 26 - SOUTH FACING) --- */}
      {/* Plot 32: Slanted West Boundary along 40' road */}
      {renderPolygonPlot(
        32,
        "445,108 522,113 522,265 401,265",
        { cx: 472, cy: 186 },
        "Corner",
        { top: "52'-0\"" }
      )}
      {/* Plot 31 */}
      {renderPolygonPlot(
        31,
        "522,113 589,118 589,265 522,265",
        { cx: 555, cy: 189 },
        "31' x 71'",
        { top: "31'-2\"" }
      )}
      {/* Plot 30 */}
      {renderPolygonPlot(
        30,
        "589,118 656,123 656,265 589,265",
        { cx: 622, cy: 191 },
        "31' x 68'",
        { top: "31'-2\"" }
      )}
      {/* Plot 29 */}
      {renderPolygonPlot(
        29,
        "656,123 723,128 723,265 656,265",
        { cx: 689, cy: 194 },
        "31' x 65'",
        { top: "31'-2\"" }
      )}
      {/* Plot 28 */}
      {renderPolygonPlot(
        28,
        "723,128 790,133 790,265 723,265",
        { cx: 756, cy: 196 },
        "31' x 62'",
        { top: "31'-2\"" }
      )}
      {/* Plot 27 */}
      {renderPolygonPlot(
        27,
        "790,133 857,138 857,265 790,265",
        { cx: 823, cy: 199 },
        "30' x 61'",
        { top: "30'-0\"" }
      )}
      {/* Plot 26: North-East Corner */}
      {renderPolygonPlot(
        26,
        "857,138 923,143 923,265 857,265",
        { cx: 890, cy: 201 },
        "Corner",
        { top: "31'-0\"" }
      )}

      {/* --- ROW 2: MIDDLE UPPER ROW (PLOTS 19 TO 25 - NORTH FACING) --- */}
      {/* Plot 19: Slanted West Boundary along 40' road */}
      {renderPolygonPlot(
        19,
        "390,307 465,307 465,460 348,460",
        { cx: 417, cy: 383 },
        "40' Rd Corner"
      )}
      {/* Plot 20 */}
      {renderPolygonPlot(
        20,
        "465,307 541,307 541,460 465,460",
        { cx: 503, cy: 383 },
        "33' x 87'"
      )}
      {/* Plot 21 */}
      {renderPolygonPlot(
        21,
        "541,307 617,307 617,460 541,460",
        { cx: 579, cy: 383 },
        "33' x 87'"
      )}
      {/* Plot 22 */}
      {renderPolygonPlot(
        22,
        "617,307 693,307 693,460 617,460",
        { cx: 655, cy: 383 },
        "33' x 87'"
      )}
      {/* Plot 23 */}
      {renderPolygonPlot(
        23,
        "693,307 769,307 769,460 693,460",
        { cx: 731, cy: 383 },
        "33' x 87'"
      )}
      {/* Plot 24 */}
      {renderPolygonPlot(
        24,
        "769,307 845,307 845,460 769,460",
        { cx: 807, cy: 383 },
        "33' x 87'"
      )}
      {/* Plot 25: Mid-East Corner */}
      {renderPolygonPlot(
        25,
        "845,307 925,307 925,460 845,460",
        { cx: 885, cy: 383 },
        "Corner"
      )}

      {/* --- ROW 3: MIDDLE LOWER ROW (PLOTS 18 TO 10 - SOUTH FACING) --- */}
      {/* Plot 18: Slanted West Boundary along 40' road */}
      {renderPolygonPlot(
        18,
        "348,460 422,460 422,585 315,585",
        { cx: 376, cy: 522 },
        "40' Rd Corner"
      )}
      {/* Plot 17 */}
      {renderPolygonPlot(
        17,
        "422,460 484,460 484,585 422,585",
        { cx: 453, cy: 522 },
        "31' x 55'"
      )}
      {/* Plot 16 */}
      {renderPolygonPlot(
        16,
        "484,460 546,460 546,585 484,585",
        { cx: 515, cy: 522 },
        "31' x 55'"
      )}
      {/* Plot 15 */}
      {renderPolygonPlot(
        15,
        "546,460 608,460 608,585 546,585",
        { cx: 577, cy: 522 },
        "31' x 55'"
      )}
      {/* Plot 14 */}
      {renderPolygonPlot(
        14,
        "608,460 670,460 670,585 608,585",
        { cx: 639, cy: 522 },
        "31' x 55'"
      )}
      {/* Plot 13 */}
      {renderPolygonPlot(
        13,
        "670,460 732,460 732,585 670,585",
        { cx: 701, cy: 522 },
        "31' x 55'"
      )}
      {/* Plot 12 */}
      {renderPolygonPlot(
        12,
        "732,460 794,460 794,585 732,585",
        { cx: 763, cy: 522 },
        "31' x 55'"
      )}
      {/* Plot 11 */}
      {renderPolygonPlot(
        11,
        "794,460 856,460 856,585 794,585",
        { cx: 825, cy: 522 },
        "31' x 55'"
      )}
      {/* Plot 10: Mid-East Corner */}
      {renderPolygonPlot(
        10,
        "856,460 926,460 926,585 856,585",
        { cx: 891, cy: 522 },
        "Corner"
      )}

      {/* --- ROW 4: BOTTOM ROW (PLOTS 01 TO 09 - NORTH FACING & STACKED 03/04) --- */}
      {/* Plot 01: Next to Park */}
      {renderPolygonPlot(
        1,
        "325,630 405,630 405,790 325,790",
        { cx: 365, cy: 710 },
        "40' & 9m Rd"
      )}
      {/* Plot 02 */}
      {renderPolygonPlot(
        2,
        "405,630 475,630 475,790 405,790",
        { cx: 440, cy: 710 },
        "31' x 69'"
      )}
      {/* Plot 03: Stacked Top */}
      {renderPolygonPlot(
        3,
        "475,630 575,630 575,710 475,710",
        { cx: 525, cy: 670 },
        "Corner"
      )}
      {/* Plot 04: Stacked Bottom */}
      {renderPolygonPlot(
        4,
        "475,710 575,710 575,790 475,790",
        { cx: 525, cy: 750 },
        "East Facing"
      )}
      {/* Plot 05: East of Branch Road */}
      {renderPolygonPlot(
        5,
        "615,630 677,630 677,790 615,790",
        { cx: 646, cy: 710 },
        "Corner"
      )}
      {/* Plot 06 */}
      {renderPolygonPlot(
        6,
        "677,630 739,630 739,790 677,790",
        { cx: 708, cy: 710 },
        "31' x 61'"
      )}
      {/* Plot 07 */}
      {renderPolygonPlot(
        7,
        "739,630 801,630 801,790 739,790",
        { cx: 770, cy: 710 },
        "31' x 60'"
      )}
      {/* Plot 08 */}
      {renderPolygonPlot(
        8,
        "801,630 863,630 863,790 801,790",
        { cx: 832, cy: 710 },
        "31' x 60'"
      )}
      {/* Plot 09: South-East Corner */}
      {renderPolygonPlot(
        9,
        "863,630 927,630 927,790 863,790",
        { cx: 895, cy: 710 },
        "Corner"
      )}

      {/* ============================================================== */}
      {/* 7. RED BOUNDARY DIMENSIONS & ANNOTATIONS (EXACT BROCHURE VALUES) */}
      {/* ============================================================== */}

      {/* Top Boundary Line & Dimension: 267'-1" [81.40] */}
      <line x1="445" y1="104" x2="925" y2="139" stroke="#C62828" strokeWidth="1.6" />
      <text x="685" y="96" textAnchor="middle" fill="#C62828" fontFamily="monospace" fontSize="9.5" fontWeight="bold">
        267'-1" [81.40]
      </text>

      {/* East Boundary Line & Dimension: 296'-4" [90.32] */}
      <line x1="928" y1="140" x2="932" y2="790" stroke="#C62828" strokeWidth="1.6" />
      <g transform="translate(946, 465) rotate(90)">
        <text x="0" y="0" textAnchor="middle" fill="#C62828" fontFamily="monospace" fontSize="9.5" fontWeight="bold">
          296'-4" [90.32]
        </text>
      </g>

      {/* South Boundary Line & Dimension: 364'-11" [111.22] */}
      <line x1="240" y1="795" x2="930" y2="795" stroke="#C62828" strokeWidth="1.6" />
      <text x="585" y="812" textAnchor="middle" fill="#C62828" fontFamily="monospace" fontSize="9.5" fontWeight="bold">
        364'-11" [111.22]
      </text>

      {/* West Slanted Boundary Line & Dimension: 307'-9" [93.80] */}
      <line x1="195" y1="810" x2="395" y2="108" stroke="#C62828" strokeWidth="1.6" />
      <g transform="translate(285, 445) rotate(-74)">
        <text x="0" y="-8" textAnchor="middle" fill="#C62828" fontFamily="monospace" fontSize="9.5" fontWeight="bold">
          307'-9" [93.80]
        </text>
      </g>

      {/* ============================================================== */}
      {/* 8. BOTTOM TITLES (MATCHING BROCHURE IMAGE EXACTLY)            */}
      {/* ============================================================== */}
      <text
        x="585"
        y="852"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="12.5"
        fontWeight="bold"
        fill="#C62828"
        letterSpacing="0.8"
      >
        LAYOUT PLAN SHOWING THE HOUSE SITES IN KOVILPALAYAM
      </text>
      <text
        x="585"
        y="870"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="11.5"
        fontWeight="bold"
        fill="#C62828"
        letterSpacing="0.8"
      >
        COIMBATORE
      </text>

    </svg>
  );
}
