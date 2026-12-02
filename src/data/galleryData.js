// Master Gallery Database & Image Storage Service
// Handles predefined project developments and custom admin-uploaded site photographs with real-time localStorage sync

export const GALLERY_CATEGORIES = [
  { value: 'all', label: 'ALL CATEGORIES' },
  { value: 'arches', label: 'ENTRANCE ARCH' },
  { value: 'roads', label: 'TAR ROADS' },
  { value: 'construction', label: 'CONSTRUCTION' },
  { value: 'villas', label: 'LUXURY VILLA' },
  { value: 'planning', label: 'TOWN PLANNING' }
];

export const CATEGORY_LABELS = {
  arches: 'ENTRANCE ARCH',
  roads: 'TAR ROADS',
  construction: 'CONSTRUCTION',
  villas: 'LUXURY VILLA',
  planning: 'TOWN PLANNING'
};

export const DEFAULT_GALLERY_IMAGES = [
  {
    id: 'gal-1',
    src: '/Images/Shashtika_Palm_Layout.jpg',
    title: 'Kambalampatti Sakthivel Avenue (64 Plots)',
    category: 'roads',
    categoryLabel: 'PLOTTED LAYOUT',
    location: 'Kambalapatti Village, Anaimalai Taluk',
    desc: '40ft & 33ft wide blacktop Panchayat tar roads, children play park, sweet natural groundwater, and DTCP No: 02/2025.'
  },
  {
    id: 'gal-2',
    src: '/Images/Kovilpalayam_Realistic_Plots.jpg',
    title: 'Kovilpalayam Magizhum Nagar (32 Plots)',
    category: 'roads',
    categoryLabel: 'STATE HIGHWAY',
    location: 'Pollachi Main Road, Kovilpalayam',
    desc: 'Direct 40ft State Highway frontage, 30ft & 24ft internal tar roads, solar street lighting, and gated entrance.'
  },
  {
    id: 'gal-3',
    src: '/Images/Shashtika_Plot_Milestone_Avenue.jpg',
    title: 'Siruvani Sakthivel Avenue (47 Plots)',
    category: 'roads',
    categoryLabel: 'FOOTHILLS PLOTS',
    location: 'Siruvani Main Road, Madawarayapuram',
    desc: 'Scenic Western Ghats foothills corridor, dedicated layout water tank with pure sweet Siruvani water, DTCP No: 261/2025.'
  },
  {
    id: 'gal-4',
    src: '/Images/Shashtika_Grand_Entrance_Arch.jpg',
    title: 'SHASHTIKA Grand Gated Entrance Arch & Security',
    category: 'arches',
    categoryLabel: 'ENTRANCE ARCH',
    location: 'Coimbatore & Pollachi Corridors',
    desc: 'Majestic gated entrance arch with illuminated SHASHTIKA branding, security post, and solar street illumination.'
  },
  {
    id: 'gal-5',
    src: '/Images/Shashtika_Luxury_Pool_Villa.jpg',
    title: 'Contemporary Luxury Pool Villa & Patio Deck',
    category: 'villas',
    categoryLabel: 'LUXURY VILLA',
    location: 'Mountain View Gated Enclave',
    desc: 'Modern minimalist residence featuring private swimming pool, outdoor waterfall cascade, timber accents, and ambient lighting.'
  },
  {
    id: 'gal-6',
    src: '/Images/Shashtika_Foothills_Plotted_Layout.jpg',
    title: 'Scenic Foothills Engineered Plots & Coconut Groves',
    category: 'roads',
    categoryLabel: 'ENGINEERED ROADS',
    location: 'Siruvani & Anaimalai Foothills',
    desc: 'Freshly paved blacktop avenues with yellow-and-black concrete curbs, avenue palm trees, and numbered boundary stones.'
  },
  {
    id: 'gal-7',
    src: '/Images/Shashtika_Modern_Luxury_Villa.jpg',
    title: 'Custom Two-Storey Architectural Villa Elevation',
    category: 'villas',
    categoryLabel: 'LUXURY HOUSE',
    location: 'Kovilpalayam & Siruvani Corridors',
    desc: 'Contemporary architectural residence featuring warm teakwood louvers, textured stucco walls, landscaped lawn, and private driveway.'
  },
  {
    id: 'gal-8',
    src: '/Images/Shashtika_Community_Park.jpg',
    title: "Children's Play Park, Gazebo & Community Green Reserve",
    category: 'planning',
    categoryLabel: 'TOWNSHIP PARK',
    location: 'Kambalampatti Township Reserve',
    desc: 'Dedicated 10% public park area with modern outdoor children play equipment, shaded pergola pavilion, and flowering gardens.'
  },
  {
    id: 'gal-9',
    src: '/Images/Shashtika_Palm_Layout.jpg',
    title: 'Avenue Palm Trees & Demarcated Residential Plots',
    category: 'roads',
    categoryLabel: 'FARM PLOTS',
    location: 'Anaimalai Highway Belt',
    desc: 'Master planned layout avenues lined with lush palm trees, demarcated plot lines, and smooth tar roads.'
  },
  {
    id: 'gal-10',
    src: '/Images/Shashtika_Grand_Entrance_Arch.jpg',
    title: 'Signature Architectural Entrance Arch & Stone Gateway',
    category: 'arches',
    categoryLabel: 'ENTRANCE ARCH',
    location: 'Township Main Gateway',
    desc: 'Engineered architectural portal with natural stone cladding, automated solar lighting, and CCTV surveillance.'
  },
  {
    id: 'gal-11',
    src: '/Images/Shashtika_Process_2_DTCP.jpg',
    title: 'Official Government DTCP Approved Master Blueprints',
    category: 'planning',
    categoryLabel: 'TOWN PLANNING',
    location: 'Kambalampatti & Siruvani',
    desc: '100% sanctioned layout blueprints with 10% dedicated public park space and wide road corridors.'
  },
  {
    id: 'gal-12',
    src: '/Images/Construction_75_Percent.jpg',
    title: 'Tar Road Paving & Solar Luminaire Installation',
    category: 'construction',
    categoryLabel: 'CONSTRUCTION',
    location: 'Siruvani Main Road',
    desc: 'Hot-mix asphalt surfacing and automatic solar street luminaire poles erected across all layout streets.'
  },
  {
    id: 'gal-13',
    src: '/Images/Shashtika_Plot_Milestone_Avenue.jpg',
    title: 'Numbered Revenue Boundary Milestone & Patta Demarcation',
    category: 'construction',
    categoryLabel: 'DEMARCATION',
    location: 'Anaimalai & Kovilpalayam Corridors',
    desc: 'Planted revenue corner boundary stones clearly demarcating each individual plot for dispute-free possession.'
  },
  {
    id: 'gal-14',
    src: '/Images/Shashtika_Process_5_Handover.jpg',
    title: 'Individual Plot Demarcation & Marker Alignment',
    category: 'construction',
    categoryLabel: 'DEMARCATION',
    location: 'Magizhum Nagar, Kovilpalayam',
    desc: 'Official survey demarcation markers aligning plot boundaries directly in accordance with DTCP layout sanctions.'
  },
  {
    id: 'gal-15',
    src: '/Images/Construction_Key_Handover.jpg',
    title: 'Plot Possession & Title Deed Handover',
    category: 'construction',
    categoryLabel: 'HANDOVER',
    location: 'Sub-Registrar Office, Pollachi',
    desc: 'Assisted registration, clear sale deed execution, and individual Patta transfer completed for plot owners.'
  },
  {
    id: 'gal-16',
    src: '/Images/Shashtika_Infrastructure_Construction.jpg',
    title: 'Heavy Bitumen Tar Paving & Stormwater Kerb Infrastructure',
    category: 'construction',
    categoryLabel: 'CONSTRUCTION',
    location: 'Coimbatore & Pollachi Regional Layouts',
    desc: 'Heavy mechanical vibratory roller asphalt compaction, underground drainage kerbs, and official boundary survey verification.'
  }
];

export const STORAGE_KEY_GALLERY = 'shashtika_gallery_master_list_v4';

export function loadMasterGalleryImages() {
  if (typeof window === 'undefined') return DEFAULT_GALLERY_IMAGES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_GALLERY);
    if (!raw) {
      // Migrate from legacy custom images if present
      const legacyRaw = localStorage.getItem('shashtika_custom_gallery_images');
      if (legacyRaw) {
        try {
          const legacyCustom = JSON.parse(legacyRaw);
          if (Array.isArray(legacyCustom) && legacyCustom.length > 0) {
            const merged = [...legacyCustom, ...DEFAULT_GALLERY_IMAGES];
            localStorage.setItem(STORAGE_KEY_GALLERY, JSON.stringify(merged));
            return merged;
          }
        } catch (e) {}
      }
      // Initialize with default images (all editable)
      localStorage.setItem(STORAGE_KEY_GALLERY, JSON.stringify(DEFAULT_GALLERY_IMAGES));
      return DEFAULT_GALLERY_IMAGES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_GALLERY_IMAGES;
  } catch (e) {
    console.error('Error loading master gallery images:', e);
    return DEFAULT_GALLERY_IMAGES;
  }
}

export function saveMasterGalleryImages(images) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_GALLERY, JSON.stringify(images));
    window.dispatchEvent(new Event('shashtika_gallery_updated'));
  } catch (e) {
    console.error('Error saving master gallery images:', e);
    throw e;
  }
}

export function resetMasterGalleryImages() {
  if (typeof window === 'undefined') return DEFAULT_GALLERY_IMAGES;
  try {
    localStorage.setItem(STORAGE_KEY_GALLERY, JSON.stringify(DEFAULT_GALLERY_IMAGES));
    window.dispatchEvent(new Event('shashtika_gallery_updated'));
    return DEFAULT_GALLERY_IMAGES;
  } catch (e) {
    console.error('Error resetting gallery images:', e);
    return DEFAULT_GALLERY_IMAGES;
  }
}

// Backwards compatibility aliases
export const loadCustomGalleryImages = loadMasterGalleryImages;
export const saveCustomGalleryImages = saveMasterGalleryImages;

// Compress uploaded client images so they fit efficiently into localStorage without quota issues
export function compressImageFile(file, maxWidth = 1200, maxHeight = 900, quality = 0.8) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No file provided'));
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e) => {
      const img = new Image();
      img.src = e.target.result;
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}
