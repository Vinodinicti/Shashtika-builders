// ==========================================================================
// SHASHTIKA - KAMBALAMPATTI (SAKTHIVEL AVENUE) LAYOUT MASTERPLAN DATA
// DTCP Approval No: 02/2025 | S.F.NO-209/1, 222/1A1 & 222/2A1B1
// Kambalapatti Village, Anaimalai Taluk, Coimbatore District
// Exactly transcribed from official approved blueprint table (Plots 1 to 64)
// Note: Price / Investment details strictly removed as per requirements
// ==========================================================================

export const PROJECT_METADATA = {
  id: "kambalampatti",
  name: "SHASHTIKA SAKTHIVEL AVENUE",
  shortName: "Sakthivel Avenue",
  englishTitle: "LAYOUT PLAN SHOWING PROPOSED HOUSE SITES AT SAKTHIVEL AVENUE IN S.F.NO-209/1, 222/1A1 & 222/2A1B1 AT KAMBALAPATTI VILLAGE, ANAIMALAI TALUK, COIMBATORE DISTRICT.",
  tamilTitle: "சக்திவேல் அவென்யூ - மனைப்பிரிவு வரைபடம் - கம்பளபட்டி கிராமம், ஆனைமலை வட்டம், கோயம்புத்தூர் மாவட்டம்",
  location: "Kambalapatti Village, Anaimalai Taluk, Coimbatore District",
  sfNumbers: "S.F.NO-209/1, 222/1A1 & 222/2A1B1",
  approvalNo: "ம.வ / கோ.உ.தி.மு. எண் : 02/2025",
  googleMapsUrl: "https://maps.google.com/?q=Kambalapatti,Anaimalai,Tamil+Nadu",
  totalPlots: 64,
  totalArea: "78,574 SQ.FT (1 ACRE 80 CENTS)",
  roads: {
    panchayatNorth: "நிலையான 12.00 மீட்டர் அகல பஞ்சாயத்து தார் சாலை",
    panchayatWest: "நிலையான 12.00 மீட்டர் அகல பஞ்சாயத்து தார் சாலை",
    mainAvenue: "உத்தேச 10.00 மீட்டர் மனைப்பிரிவு சாலை",
    crossRoad1: "உத்தேச 7.20 மீட்டர் மனைப்பிரிவு சாலை",
    crossRoad2: "உத்தேச 9.00 மீட்டர் மனைப்பிரிவு சாலை"
  },
  amenities: {
    park: "பொது உபயோகம் (Children Park & Open Space)",
    eb: "TANGEDCO (Electricity Substation & Transformer Reserve)",
    powerLineNotice: "மனுதாரர் சொந்த செலவில் மாற்றியமைக்கப்பட வேண்டிய குறைந்த அழுத்த மின்கம்பி பாதை"
  },
  locationHighlights: {
    title: "Sakthivel Avenue Highlights",
    subtitle: "Kambalampatti • Anaimalai Taluk Corridor, Coimbatore District",
    image: "/Images/Kambalampatti_Realistic_Plots.jpg",
    imageCaption: "Sakthivel Avenue - 64 DTCP Approved Plots",
    tag: "LOCATION & AMENITIES",
    points: [
      "40 FT (12.00m) & 33 FT (10.00m) wide blacktop Panchayat tar roads",
      "15 minutes to Aliyar Dam & Pollachi Bus Terminal",
      "Dedicated Children Play Park and Open Reserve (Public Purpose)",
      "100% DTCP Approved (No: 02/2025) with clear parent documents"
    ],
    amenitiesList: [
      { icon: "🛣️", title: "40 FT & 33 FT Tar Roads", desc: "Engineered blacktop Panchayat tar roads" },
      { icon: "🌳", title: "Children Park & Open Space", desc: "Dedicated public open space (பொது உபயோகம்)" },
      { icon: "💧", title: "Sweet Natural Groundwater", desc: "Copious potable water & pleasant mountain air" },
      { icon: "💡", title: "TANGEDCO Electricity", desc: "Dedicated power transformer & street lights" },
      { icon: "🏛️", title: "Gated Entrance Arch", desc: "Grand entrance arch & secured layout boundary" },
      { icon: "🧭", title: "100% Vastu Compliant", desc: "North and East facing residential house plots" }
    ],
    nearbyPlaces: [
      {
        name: "Anaimalai Masaniamman Temple",
        desc: "Sacred Shakti shrine in Anaimalai revered across Tamil Nadu for spiritual heritage, architecture, and daily worship.",
        image: "/Images/Nearby_Masaniamman_Temple.jpg"
      },
      {
        name: "Aliyar Dam, Park & Canals",
        desc: "Scenic foothill reservoir framed by the Western Ghats with landscaped gardens, boating, and cool valley breezes.",
        image: "/Images/Nearby_Aliyar_Dam.jpg"
      },
      {
        name: "Pollachi Bus Terminal & Railway Junction",
        desc: "Major regional transit hub connecting Pollachi directly with Coimbatore, Palakkad, and Madurai corridors.",
        image: "/Images/Nearby_Pollachi_Bus_Terminal.jpg"
      },
      {
        name: "Topslip & Anamalai Tiger Reserve",
        desc: "Lush protected rainforest sanctuary offering eco-tourism trails, misty mountain views, and rich biodiversity.",
        image: "/Images/Nearby_Topslip_Tiger_Reserve.jpg"
      },
      {
        name: "Reputed CBSE Schools & Colleges",
        desc: "Top-rated CBSE schools, polytechnics, and engineering institutions located along the Anaimalai–Pollachi stretch.",
        image: "/Images/Nearby_CBSE_Schools.jpg"
      }
    ]
  }
};

// Exact 64 plots matching the blueprint table (Plot.No, Sq.Ft, Cent, Rem. Sq.Ft)
export const PLOTS_DATA = [
  { number: 1,  sqft: 1615, cent: 3, remSqft: 308, dim: "Corner", facing: "North-East Corner", road: "12.00m Panchayat & 10.00m Avenue", status: "AVAILABLE" },
  { number: 2,  sqft: 1142, cent: 2, remSqft: 271, dim: "28' x 40'", facing: "North Facing", road: "12.00m Panchayat Tar Road", status: "AVAILABLE" },
  { number: 3,  sqft: 1125, cent: 2, remSqft: 254, dim: "28' x 40'", facing: "North Facing", road: "12.00m Panchayat Tar Road", status: "PRE-BOOKED" },
  { number: 4,  sqft: 1151, cent: 2, remSqft: 280, dim: "28' x 41'", facing: "North Facing", road: "12.00m Panchayat Tar Road", status: "AVAILABLE" },
  { number: 5,  sqft: 1178, cent: 2, remSqft: 306, dim: "28' x 42'", facing: "North Facing", road: "12.00m Panchayat Tar Road", status: "SOLD" },
  { number: 6,  sqft: 1188, cent: 2, remSqft: 316, dim: "Corner", facing: "North Facing / Corner", road: "12.00m Road & 10.00m Avenue", status: "AVAILABLE" },
  { number: 7,  sqft: 1235, cent: 2, remSqft: 364, dim: "Corner", facing: "North Facing / Corner", road: "12.00m Road & 10.00m Avenue", status: "AVAILABLE" },
  { number: 8,  sqft: 1283, cent: 2, remSqft: 411, dim: "30' x 42'", facing: "North Facing", road: "12.00m Panchayat Tar Road", status: "PRE-BOOKED" },
  { number: 9,  sqft: 1309, cent: 3, remSqft: 2,   dim: "30' x 43'", facing: "North Facing", road: "12.00m Panchayat Tar Road", status: "AVAILABLE" },
  { number: 10, sqft: 1335, cent: 3, remSqft: 28,  dim: "30' x 44'", facing: "North Facing", road: "12.00m Panchayat Tar Road", status: "SOLD" },
  { number: 11, sqft: 1361, cent: 3, remSqft: 54,  dim: "30' x 45'", facing: "North Facing", road: "12.00m Panchayat Tar Road", status: "AVAILABLE" },
  { number: 12, sqft: 1384, cent: 3, remSqft: 77,  dim: "30' x 46'", facing: "North Facing", road: "12.00m Panchayat Tar Road", status: "AVAILABLE" },
  { number: 13, sqft: 1377, cent: 3, remSqft: 70,  dim: "Corner", facing: "North-West Corner", road: "12.00m Panchayat Tar Road", status: "SOLD" },
  { number: 14, sqft: 1147, cent: 2, remSqft: 275, dim: "Corner", facing: "South Facing / West", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 15, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 16, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "7.20m Layout Avenue", status: "SOLD" },
  { number: 17, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 18, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "7.20m Layout Avenue", status: "PRE-BOOKED" },
  { number: 19, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 20, sqft: 1038, cent: 2, remSqft: 166, dim: "Corner", facing: "South-East Corner", road: "7.20m & 10.00m Main Avenue", status: "AVAILABLE" },
  { number: 21, sqft: 1038, cent: 2, remSqft: 166, dim: "Corner", facing: "South-West Corner", road: "7.20m & 10.00m Main Avenue", status: "AVAILABLE" },
  { number: 22, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 23, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "7.20m Layout Avenue", status: "SOLD" },
  { number: 24, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 25, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "7.20m Layout Avenue", status: "PRE-BOOKED" },
  { number: 26, sqft: 1151, cent: 2, remSqft: 279, dim: "Corner", facing: "South-East Corner", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 27, sqft: 1185, cent: 2, remSqft: 314, dim: "Corner", facing: "North-East Corner", road: "7.20m Avenue & Park View", status: "AVAILABLE" },
  { number: 28, sqft: 1200, cent: 2, remSqft: 329, dim: "30' x 40'", facing: "North Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 29, sqft: 1200, cent: 2, remSqft: 329, dim: "30' x 40'", facing: "North Facing", road: "7.20m Layout Avenue", status: "SOLD" },
  { number: 30, sqft: 1200, cent: 2, remSqft: 329, dim: "30' x 40'", facing: "North Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 31, sqft: 1200, cent: 2, remSqft: 329, dim: "30' x 40'", facing: "North Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 32, sqft: 1188, cent: 2, remSqft: 316, dim: "Corner", facing: "North-West Corner", road: "7.20m & 10.00m Main Avenue", status: "PRE-BOOKED" },
  { number: 33, sqft: 1188, cent: 2, remSqft: 316, dim: "Corner", facing: "North-East Corner", road: "7.20m & 10.00m Main Avenue", status: "AVAILABLE" },
  { number: 34, sqft: 1200, cent: 2, remSqft: 329, dim: "30' x 40'", facing: "North Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 35, sqft: 1200, cent: 2, remSqft: 329, dim: "30' x 40'", facing: "North Facing", road: "7.20m Layout Avenue", status: "SOLD" },
  { number: 36, sqft: 1200, cent: 2, remSqft: 329, dim: "30' x 40'", facing: "North Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 37, sqft: 1200, cent: 2, remSqft: 329, dim: "30' x 40'", facing: "North Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 38, sqft: 1200, cent: 2, remSqft: 329, dim: "30' x 40'", facing: "North Facing", road: "7.20m Layout Avenue", status: "AVAILABLE" },
  { number: 39, sqft: 1522, cent: 3, remSqft: 216, dim: "Corner", facing: "North-West Corner", road: "7.20m Layout Avenue", status: "SOLD" },
  { number: 40, sqft: 1445, cent: 3, remSqft: 138, dim: "Corner", facing: "South-West Corner", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 41, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 42, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "9.00m Layout Avenue", status: "PRE-BOOKED" },
  { number: 43, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 44, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "9.00m Layout Avenue", status: "SOLD" },
  { number: 45, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 46, sqft: 1038, cent: 2, remSqft: 166, dim: "Corner", facing: "South-East Corner", road: "9.00m & 10.00m Main Avenue", status: "AVAILABLE" },
  { number: 47, sqft: 1038, cent: 2, remSqft: 166, dim: "Corner", facing: "South-West Corner", road: "9.00m & 10.00m Main Avenue", status: "AVAILABLE" },
  { number: 48, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 49, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "9.00m Layout Avenue", status: "SOLD" },
  { number: 50, sqft: 1050, cent: 2, remSqft: 179, dim: "30' x 35'", facing: "South Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 51, sqft: 1050, cent: 2, remSqft: 179, dim: "Corner", facing: "South-East / Park Adj", road: "9.00m Layout Avenue", status: "PRE-BOOKED" },
  { number: 52, sqft: 991,  cent: 2, remSqft: 120, dim: "Corner", facing: "North-East Corner", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 53, sqft: 1238, cent: 2, remSqft: 366, dim: "30' x 41'", facing: "North Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 54, sqft: 1249, cent: 2, remSqft: 378, dim: "30' x 41'", facing: "North Facing", road: "9.00m Layout Avenue", status: "SOLD" },
  { number: 55, sqft: 1256, cent: 2, remSqft: 385, dim: "30' x 42'", facing: "North Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 56, sqft: 1264, cent: 2, remSqft: 393, dim: "30' x 42'", facing: "North Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 57, sqft: 1259, cent: 2, remSqft: 388, dim: "Corner", facing: "North-West Corner", road: "9.00m & 10.00m Main Avenue", status: "AVAILABLE" },
  { number: 58, sqft: 1274, cent: 2, remSqft: 403, dim: "Corner", facing: "North-East Corner", road: "9.00m & 10.00m Main Avenue", status: "PRE-BOOKED" },
  { number: 59, sqft: 1294, cent: 2, remSqft: 423, dim: "30' x 43'", facing: "North Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 60, sqft: 1305, cent: 2, remSqft: 434, dim: "30' x 43'", facing: "North Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 61, sqft: 1320, cent: 3, remSqft: 13,  dim: "30' x 44'", facing: "North Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 62, sqft: 1335, cent: 3, remSqft: 28,  dim: "30' x 44'", facing: "North Facing", road: "9.00m Layout Avenue", status: "SOLD" },
  { number: 63, sqft: 1346, cent: 3, remSqft: 39,  dim: "30' x 45'", facing: "North Facing", road: "9.00m Layout Avenue", status: "AVAILABLE" },
  { number: 64, sqft: 2149, cent: 4, remSqft: 406, dim: "Corner", facing: "North-West Grand Corner", road: "9.00m Layout Avenue", status: "AVAILABLE" }
];

export function getPlotStats() {
  const total = PLOTS_DATA.length;
  const available = PLOTS_DATA.filter(p => p.status === 'AVAILABLE').length;
  const prebooked = PLOTS_DATA.filter(p => p.status === 'PRE-BOOKED').length;
  const sold = PLOTS_DATA.filter(p => p.status === 'SOLD').length;
  return { total, available, prebooked, sold };
}
