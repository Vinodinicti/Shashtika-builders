import React from 'react';

/**
 * SiruvaniBlueprintSVG
 * Recreated to match the official Sakthivel's Avenue master plan flyer (Siruvani Main Road, Madawarayapuram).
 * DTCP Approval No: 261/2025 | Plots 1 to 47
 *
 * Key authentic architectural features matching the image:
 * 1. Slanted "Siruvani Main Road" on the far right with irrigation canal bridges.
 * 2. Commercial space reserves (89/1A2A, 89/1A3A1, 89/1A3B) along the eastern corridor.
 * 3. 5 vertical cross-roads with chamfered / splayed corner blocks.
 * 4. Distinct blocks: Top Row (Plots 1-16 & 28-36), Block A (Plots 47-45), Block B (Plots 44-40 + Water Tank),
 *    Block C (Plots 37-34), Block D (Booked plots), Block E (Plots 18-13), Block F (Plots 10-12).
 * 5. Clean 2-digit plot numbers & sft format matching Kambalampatti layout.
 */
export default function SiruvaniBlueprintSVG({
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
          fill: '#1D4D27',       // Deep forest green (same as Kambalampatti)
          hoverFill: '#266434',
          stroke: '#C6A15B',     // Crisp gold border separating plots (exact same as Kambalampatti)
          textColor: '#FFFFFF'
        };
      case 'PRE-BOOKED':
        return {
          fill: '#C99E5B',       // Warm sandal / gold (same as Kambalampatti)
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

  // Helper to render plots with clean Kambalampatti typography
  const renderPlot = (plotNum, x, y, width, height, watermark = null) => {
    const plot = getPlotObj(plotNum);
    if (!plot) return null;

    const s = getStatusStyle(plot.status);
    const dimmed = isDimmed(plot.status);
    const isSelected = selectedPlot && selectedPlot.number === plot.number;
    const cx = x + width / 2;
    const cy = y + height / 2;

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
        {/* Base Rectangle */}
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill={s.fill}
          stroke={isSelected ? '#FFE082' : s.stroke}
          strokeWidth={isSelected ? '3.5' : '1.2'}
          rx="2"
          filter={isSelected ? 'url(#selected-glow-siru)' : 'url(#plot-shadow-siru)'}
          className="transition-colors duration-150 hover:brightness-110"
        />

        {/* Watermark for Sold or Booked (Subtle like the blueprint) */}
        {watermark && (
          <text
            x={cx}
            y={cy - 14}
            textAnchor="middle"
            fill={s.textColor}
            opacity="0.25"
            fontFamily="sans-serif"
            fontSize="8"
            fontWeight="900"
            letterSpacing="0.8"
          >
            {watermark}
          </text>
        )}

        {/* 2-Digit Plot Number (Clean bold format enlarged for clear visibility) */}
        <text
          x={cx}
          y={width < 45 ? cy - 4 : cy - 6}
          fill={s.textColor}
          fontFamily="monospace"
          fontSize={width < 45 ? '14' : '18'}
          fontWeight="900"
          textAnchor="middle"
        >
          {String(plotNum).padStart(2, '0')}
        </text>

        {/* Plot Sq.Ft Area Text (Enlarged and crisp) */}
        <text
          x={cx}
          y={width < 45 ? cy + 10 : cy + 13}
          fill={s.textColor}
          opacity="0.95"
          fontFamily="sans-serif"
          fontSize={width < 45 ? '8.5' : '11.5'}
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
      id="siruvani-blueprint-svg"
      viewBox="0 0 1220 720"
      className="w-full max-w-[1140px] h-auto select-none block"
      style={{ filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.08))' }}
    >
      <defs>
        <filter id="plot-shadow-siru" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodOpacity="0.18" />
        </filter>
        <filter id="selected-glow-siru" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#FFE082" floodOpacity="1" />
        </filter>
      </defs>

      {/* 1. Base Blueprint Background (Warm Olive Parchment matching the flyer) */}
      <rect x="0" y="0" width="1220" height="720" fill="#EAE5CF" />

      {/* Outer Border */}
      <rect x="10" y="10" width="1200" height="700" fill="none" stroke="#2B1810" strokeWidth="2.2" />
      <rect x="16" y="16" width="1188" height="688" fill="none" stroke="#2B1810" strokeWidth="0.8" />

      {/* 2. Top Title & Heading matching flyer */}
      <text x="500" y="42" fontFamily="serif" fontSize="19" fontWeight="bold" fill="#1A3026" textAnchor="middle" letterSpacing="0.6">
        Sakthivel's Avenue
      </text>
      <text x="500" y="58" fontFamily="serif" fontSize="11" fontWeight="bold" fill="#2E523E" textAnchor="middle" letterSpacing="0.4">
        Site Layout Plan / தள வரைபடம்
      </text>

      {/* Top Right DTCP Seal */}
      <g transform="translate(1125, 40)">
        <circle cx="0" cy="0" r="18" fill="#FFFDF8" stroke="#8D6E63" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="15" fill="none" stroke="#8D6E63" strokeWidth="0.8" strokeDasharray="2 1.5" />
        <text x="0" y="-3" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#8D6E63" fontFamily="sans-serif">APPROVED</text>
        <text x="0" y="6" textAnchor="middle" fontSize="8" fontWeight="900" fill="#8D6E63" fontFamily="sans-serif">DTCP</text>
        <text x="0" y="27" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1A0709" fontFamily="sans-serif">261/2025</text>
      </g>

      {/* ============================================================== */}
      {/* 3. ROADS NETWORK (MATCHING OFFICIAL FLYER ROAD PATTERN)         */}
      {/* ============================================================== */}

      {/* A. MAIN CENTRAL HORIZONTAL ROAD (Directly connects to Slanted Road on East) */}
      <polygon
        points="30,195 1072,195 1080,240 30,240"
        fill="#1C1C1C"
        stroke="#1A0709"
        strokeWidth="1.2"
      />
      <line x1="30" y1="217.5" x2="1076" y2="217.5" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="10 6" />

      {/* B. TOP VERTICAL ROAD GAP (Between Top Left Group and Top Right Group) */}
      <polygon
        points="440,70 475,70 475,195 440,195"
        fill="#1C1C1C"
        stroke="#1A0709"
        strokeWidth="1.1"
      />
      <line x1="457.5" y1="70" x2="457.5" y2="195" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="7 5" />

      {/* C. BOTTOM VERTICAL CROSS ROADS (Between Blocks A, B, C, D, E, F) */}
      {/* Cross Road 1: Between Block A and Block B */}
      <polygon points="108,240 142,240 142,545 108,545" fill="#1C1C1C" stroke="#1A0709" strokeWidth="1.1" />
      <line x1="125" y1="240" x2="125" y2="545" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="7 5" />

      {/* Cross Road 2: Between Block B and Block C */}
      <polygon points="305,240 340,240 340,545 305,545" fill="#1C1C1C" stroke="#1A0709" strokeWidth="1.1" />
      <line x1="322.5" y1="240" x2="322.5" y2="545" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="7 5" />

      {/* Cross Road 3: Between Block C and Block D (Connects with Top Road) */}
      <polygon points="502,240 538,240 538,545 502,545" fill="#1C1C1C" stroke="#1A0709" strokeWidth="1.1" />
      <line x1="520" y1="240" x2="520" y2="545" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="7 5" />

      {/* Cross Road 4: Between Block D and Block E */}
      <polygon points="700,240 735,240 735,545 700,545" fill="#1C1C1C" stroke="#1A0709" strokeWidth="1.1" />
      <line x1="717.5" y1="240" x2="717.5" y2="545" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="7 5" />

      {/* Cross Road 5: Between Block E and Block F (Commercial Block) */}
      <polygon points="898,240 932,240 932,545 898,545" fill="#1C1C1C" stroke="#1A0709" strokeWidth="1.1" />
      <line x1="915" y1="240" x2="915" y2="545" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="7 5" />

      {/* D. SLANTED SIRUVANI MAIN ROAD ON FAR RIGHT (With Irrigation Canal Bridges) */}
      {/* Top canal water stream */}
      <path d="M 1025,22 Q 1065,12 1105,22 T 1145,22" fill="none" stroke="#00A0E9" strokeWidth="4.5" />
      <path d="M 1025,26 Q 1065,16 1105,26 T 1145,26" fill="none" stroke="#4FC3F7" strokeWidth="2.5" />
      {/* Bottom canal water stream */}
      <path d="M 1125,592 Q 1165,582 1205,592 T 1245,592" fill="none" stroke="#00A0E9" strokeWidth="4.5" />
      <path d="M 1125,596 Q 1165,586 1205,596 T 1245,596" fill="none" stroke="#4FC3F7" strokeWidth="2.5" />

      {/* Slanted Road Polygon (From Top Canal to Bottom Canal) */}
      <polygon
        points="1042,28 1098,28 1198,588 1142,588"
        fill="#1C1C1C"
        stroke="#1A0709"
        strokeWidth="1.4"
      />
      {/* Center line along slant */}
      <line x1="1070" y1="28" x2="1170" y2="588" stroke="#FFFFFF" strokeWidth="1.6" strokeDasharray="10 6" />
      {/* White borders */}
      <line x1="1044" y1="28" x2="1144" y2="588" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" />
      <line x1="1096" y1="28" x2="1196" y2="588" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" />

      {/* Road text */}
      <g transform="translate(1125, 330) rotate(72)">
        <text x="0" y="0" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="9" fontWeight="bold" letterSpacing="1">
          SIRUVANI MAIN ROAD
        </text>
      </g>

      {/* Road bridge curbs */}
      <line x1="1037" y1="28" x2="1103" y2="28" stroke="#8D6E63" strokeWidth="3" />
      <line x1="1137" y1="588" x2="1203" y2="588" stroke="#8D6E63" strokeWidth="3" />

      {/* ============================================================== */}
      {/* 4. PLOTS RENDERING (PLOTS 01 TO 47 MATCHING FLYER)             */}
      {/* ============================================================== */}

      {/* --- TOP ROW: LEFT GROUP (PLOTS 01 TO 08) --- */}
      {renderPlot(1, 30, 70, 48, 125, "SOLD")}
      {renderPlot(2, 78, 70, 36, 125, "SOLD")}
      {renderPlot(3, 114, 70, 36, 125, "SOLD")}
      {renderPlot(4, 150, 70, 36, 125, "SOLD")}
      {renderPlot(5, 186, 70, 36, 125)}
      {renderPlot(6, 222, 70, 36, 125)}
      {renderPlot(7, 258, 70, 38, 125)}
      {renderPlot(8, 296, 70, 38, 125)}
      {/* Plots 27 & 28 top branch (or booked continuation) */}
      {renderPlot(27, 334, 70, 53, 125, "BOOKED")}
      {renderPlot(28, 387, 70, 53, 125, "BOOKED")}

      {/* --- TOP ROW: RIGHT GROUP (PLOTS 29 TO 36 & COMMERCIAL SPACE) --- */}
      {renderPlot(29, 475, 70, 37, 125)}
      {renderPlot(30, 512, 70, 37, 125)}
      {renderPlot(31, 549, 70, 37, 125)}
      {renderPlot(32, 586, 70, 37, 125)}
      {renderPlot(33, 623, 70, 37, 125)}
      {renderPlot(34, 660, 70, 37, 125)}
      {renderPlot(35, 697, 70, 37, 125)}
      {renderPlot(36, 734, 70, 37, 125)}
      {renderPlot(16, 771, 70, 44, 125, "SOLD")}

      {/* Commercial Space 1 (Top East: 89/1A2A) - Matching Flyer Exactly */}
      <g className="cursor-default">
        <polygon
          points="815,70 1050,70 1072,195 815,195"
          fill="#EAE5CF"
          stroke="#1A0709"
          strokeWidth="1.3"
        />
        {/* Left vertical text: 89/1A2A and 17.1 */}
        <g transform="translate(835, 142) rotate(-90)">
          <text x="0" y="-3" textAnchor="middle" fill="#1A0709" fontSize="10.5" fontWeight="900" fontFamily="sans-serif">
            89/1A2A
          </text>
          <text x="0" y="11" textAnchor="middle" fill="#1A0709" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">
            17.1
          </text>
        </g>
        {/* Centered label: COMMERCIAL SPACE */}
        <text
          x="942"
          y="126"
          textAnchor="middle"
          fill="#1A0709"
          fontSize="11"
          fontWeight="900"
          fontFamily="sans-serif"
          letterSpacing="0.8"
        >
          COMMERCIAL SPACE
        </text>
        {/* Bottom width: 31.6 */}
        <text
          x="942"
          y="180"
          textAnchor="middle"
          fill="#1A0709"
          fontSize="11"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          31.6
        </text>
      </g>

      {/* --- BOTTOM ROW: BLOCK A (PLOTS 47, 46, 45) --- */}
      {renderPlot(47, 30, 240, 78, 98, "SOLD")}
      {renderPlot(46, 30, 338, 78, 103)}
      {renderPlot(45, 30, 441, 78, 104)}

      {/* --- BOTTOM ROW: BLOCK B (PLOTS 44 TO 40 & WATER TANK) --- */}
      {/* Splayed Top corners on Block B */}
      {renderPlot(44, 142, 240, 78, 98)}
      {renderPlot(43, 142, 338, 78, 103)}
      {/* Water Tank */}
      <g transform="translate(142, 441)">
        <rect x="0" y="0" width="78" height="104" fill="#4DD0E1" stroke="#00838F" strokeWidth="1.2" rx="1.5" />
        <text x="39" y="52" textAnchor="middle" fill="#006064" fontSize="8" fontWeight="bold" fontFamily="sans-serif">Water Tank</text>
        <text x="39" y="66" textAnchor="middle" fill="#006064" fontSize="6.5" fontFamily="sans-serif">3.2 x 3.4</text>
      </g>
      {/* Right Column of Block B */}
      {renderPlot(42, 220, 240, 85, 98)}
      {renderPlot(41, 220, 338, 85, 103)}
      {renderPlot(40, 220, 441, 85, 104)}

      {/* --- BOTTOM ROW: BLOCK C (PLOTS 37 TO 34) --- */}
      {renderPlot(37, 340, 240, 78, 98)}
      {renderPlot(38, 340, 338, 78, 103)}
      {renderPlot(39, 340, 441, 78, 104)}
      {/* Right Column of Block C */}
      {renderPlot(36, 418, 240, 84, 98, "SOLD")}
      {renderPlot(35, 418, 338, 84, 103)}
      {renderPlot(34, 418, 441, 84, 104)}

      {/* --- BOTTOM ROW: BLOCK D (BOOKED BLOCK) --- */}
      {renderPlot(25, 538, 240, 78, 98, "BOOKED")}
      {renderPlot(26, 538, 338, 78, 103, "BOOKED")}
      {renderPlot(24, 538, 441, 78, 104)}
      {/* Right Column of Block D */}
      {renderPlot(23, 616, 240, 84, 98, "BOOKED")}
      {renderPlot(22, 616, 338, 84, 103, "BOOKED")}
      {renderPlot(19, 616, 441, 84, 104)}

      {/* --- BOTTOM ROW: BLOCK E (PLOTS 18 TO 13) --- */}
      {renderPlot(18, 735, 240, 78, 98)}
      {renderPlot(17, 735, 338, 78, 103)}
      {renderPlot(21, 735, 441, 78, 104)}
      {/* Right Column of Block E */}
      {renderPlot(15, 813, 240, 85, 98, "SOLD")}
      {renderPlot(14, 813, 338, 85, 103)}
      {renderPlot(13, 813, 441, 85, 104)}

      {/* --- BOTTOM ROW: BLOCK F (PLOTS 09, 10, 11, 12 - TOP TO BOTTOM MATCHING FLYER) --- */}
      {renderPlot(9, 932, 240, 72, 75)}
      {renderPlot(10, 932, 315, 72, 75)}
      {renderPlot(11, 932, 390, 72, 75)}
      {renderPlot(12, 932, 465, 72, 80)}

      {/* COMMERCIAL SPACE 2 & 3 (East of Plots 09-12) - Matching Flyer Exactly */}
      {/* Commercial Space 2 (Mid East: 89/1A3A1) */}
      <g className="cursor-default">
        <polygon
          points="1004,240 1080,240 1107,390 1004,390"
          fill="#EAE5CF"
          stroke="#1A0709"
          strokeWidth="1.3"
        />
        {/* Top dimension: 21.6 */}
        <text
          x="1038"
          y="258"
          textAnchor="middle"
          fill="#1A0709"
          fontSize="10"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          21.6
        </text>
        {/* Left vertical text: 89/1A3A1 */}
        <g transform="translate(1022, 325) rotate(-90)">
          <text x="0" y="0" textAnchor="middle" fill="#1A0709" fontSize="9.5" fontWeight="900" fontFamily="sans-serif">
            89/1A3A1
          </text>
        </g>
        {/* Centered label: COMMERCIAL SPACE */}
        <text
          x="1060"
          y="320"
          textAnchor="middle"
          fill="#1A0709"
          fontSize="8"
          fontWeight="900"
          fontFamily="sans-serif"
          letterSpacing="0.4"
        >
          COMMERCIAL SPACE
        </text>
      </g>

      {/* Commercial Space 3 (Bottom East: 89/1A3B) */}
      <g className="cursor-default">
        <polygon
          points="1004,390 1107,390 1135,545 1004,545"
          fill="#EAE5CF"
          stroke="#1A0709"
          strokeWidth="1.3"
        />
        {/* Left vertical text: 89/1A3B */}
        <g transform="translate(1022, 478) rotate(-90)">
          <text x="0" y="0" textAnchor="middle" fill="#1A0709" fontSize="9.5" fontWeight="900" fontFamily="sans-serif">
            89/1A3B
          </text>
        </g>
        {/* Centered label: COMMERCIAL SPACE */}
        <text
          x="1075"
          y="475"
          textAnchor="middle"
          fill="#1A0709"
          fontSize="8"
          fontWeight="900"
          fontFamily="sans-serif"
          letterSpacing="0.4"
        >
          COMMERCIAL SPACE
        </text>
      </g>

      {/* ============================================================== */}
      {/* 5. RED BOUNDARY DIMENSIONS (EXACT VALUES FROM FLYER)           */}
      {/* ============================================================== */}
      {/* Top dimensions: 64.6 and 94.3 */}
      <text x="240" y="58" fill="#1A0709" fontFamily="sans-serif" fontSize="10.5" fontWeight="bold" textAnchor="middle">
        64.6
      </text>
      <text x="740" y="58" fill="#1A0709" fontFamily="sans-serif" fontSize="10.5" fontWeight="bold" textAnchor="middle">
        94.3
      </text>

      {/* Left dimensions: 28.2 and 24.6 */}
      <g transform="translate(18, 135) rotate(-90)">
        <text x="0" y="0" fill="#1A0709" fontFamily="sans-serif" fontSize="10" fontWeight="bold" textAnchor="middle">28.2</text>
      </g>
      <g transform="translate(18, 390) rotate(-90)">
        <text x="0" y="0" fill="#1A0709" fontFamily="sans-serif" fontSize="10" fontWeight="bold" textAnchor="middle">24.6</text>
      </g>

      {/* Bottom dimensions: 58.4 and 114.5 */}
      <text x="240" y="575" fill="#1A0709" fontFamily="sans-serif" fontSize="10.5" fontWeight="bold" textAnchor="middle">
        58.4
      </text>
      <text x="740" y="575" fill="#1A0709" fontFamily="sans-serif" fontSize="10.5" fontWeight="bold" textAnchor="middle">
        114.5
      </text>

      {/* 6. Classical Compass Rose (Bottom Right matching flyer) */}
      <g transform="translate(1020, 620)" pointerEvents="none">
        <circle cx="0" cy="0" r="16" fill="none" stroke="#1A0709" strokeWidth="1.2" />
        {/* Oriented arrow pointing up/right */}
        <polygon points="12,-16 0,-4 3,3" fill="#1A0709" />
        <polygon points="-12,16 0,4 -3,-3" fill="#8D6E63" />
        <text x="22" y="3" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#1A0709">N</text>
      </g>

    </svg>
  );
}
