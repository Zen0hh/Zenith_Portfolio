// ============================================================
// Zenith's Portfolio — CONTENT FILE (data.js)
// ============================================================
// Edit this file to add or update your video links and info.
// The site also lets you paste links via the "+ Add a piece" button in the header!
// ============================================================

const PORTFOLIO_CONFIG = {
  name: "Zenith Onta",
  shortName: "ZENITH",
  year: 2026,
  roles: ["Video Editor", "Colorist", "Motion Designer"],
  tagline:
    "I turn raw footage into scroll-stopping stories — reels, YouTube videos, and brand films with color and motion that keep people watching.",
  location: "Kathmandu, Nepal",
  timezoneLabel: "NPT",
  contact: {
    email: "ontazenith@gmail.com",
    phone: "+977 9849987127",
    whatsapp: "9779849987127", // country code + number, no "+" or spaces
    address: "Samakhusi, Kathmandu"
  },
  socials: {
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
    behance: ""
  },
  formEndpoint: "https://formsubmit.co/ajax/ontazenith@gmail.com"
};

// Colors palette matching portfolio-lab:
// #bcdcff (soft blue) | #dfff62 (acid lime) | #ff735f (signal coral) | #cdbdff (lavender) | #bde8d5 (mint)

// Zenith's Portfolio Data — Video Shelf Cuts (Exported 12/11/2026)
const PORTFOLIO_ITEMS = [
  {
    "id": "yt-4eYSBZOCOuE-whatswith-npl",
    "title": "How NPL Makes Money | What's With Podcast",
    "url": "https://youtu.be/4eYSBZOCOuE?si=04MkcTw24AAysRA_",
    "source": "youtube",
    "category": "motion",
    "year": "2026",
    "role": "Trailer Animation & Full Edit",
    "orientation": "landscape",
    "description": "Podcast trailer animation and full podcast edit for What's With Channel",
    "thumbnail": "",
    "color": "#dfff62",
    "glyph": "WW",
    "featured": true,
    "duration": "play"
  },
  {
    "id": "yt-B6lZRc6IUWw-whatswith-brutal",
    "title": "1 CEO vs 20 Gen Z Workers (ft. Manoj Gyawali) | BRUTAL",
    "url": "https://youtu.be/B6lZRc6IUWw?si=tGGYeNEIk2_O4TmY",
    "source": "youtube",
    "category": "cinematic",
    "year": "2026",
    "role": "Trailer & Full Episode Edit",
    "orientation": "landscape",
    "description": "Edited trailer and whole episode for What's With Brutal 1vs 20 show",
    "thumbnail": "",
    "color": "#dfff62",
    "glyph": "BR",
    "featured": true,
    "duration": "play"
  },
  {
    "id": "1791432956324-vlog-edit-for-a-us-based-startup-ceo",
    "title": "Vlog Edit for a US based startup CEO",
    "url": "https://drive.google.com/file/d/1cxE1qsBYh2kBJ4u-eLvJdab2qeLTc3Ds/view?usp=drive_link",
    "source": "drive",
    "category": "cinematic",
    "year": "2026",
    "role": "Edit, Plan, Design",
    "orientation": "landscape",
    "description": "Fast cuts and effects edit for a CEO going through his YC journey as a founder",
    "thumbnail": "",
    "color": "#ff735f",
    "glyph": "VL",
    "featured": false,
    "duration": "play"
  },
  {
    "id": "1791432235657-podcast-trailer-edit-1",
    "title": "Podcast Trailer Edit 1",
    "url": "https://drive.google.com/file/d/11xMrr8mopPKlri18uVKOl_OZfCOBQhzQ/view?usp=sharing",
    "source": "drive",
    "category": "motion",
    "year": "2025",
    "role": "Edit, Animation, SFX",
    "orientation": "landscape",
    "description": "Edited a Podcast and the Trailer For YT channel",
    "thumbnail": "",
    "color": "#dfff62",
    "glyph": "PO",
    "featured": false,
    "duration": "play"
  },
  {
    "id": "1791432085103-podcast-trailer-animation",
    "title": "Startup Style Edit",
    "url": "https://drive.google.com/file/d/1-8Z5dpIAgeQXWcyNcme-ri0kQo_J4Teq/view?usp=sharing",
    "source": "drive",
    "category": "motion",
    "year": "2025",
    "role": "Edit, Sound",
    "orientation": "landscape",
    "description": "Edited Startup Style video through Standard Package",
    "thumbnail": "",
    "color": "#ff735f",
    "glyph": "PO",
    "featured": false,
    "duration": "play"
  },
  {
    "id": "g-3",
    "title": "Edit for a US based company",
    "category": "cinematic",
    "role": "Edit & Graphic",
    "year": "2026",
    "orientation": "landscape",
    "color": "#ff735f",
    "glyph": "03",
    "duration": "01:40",
    "featured": true,
    "description": "After Effects compositing, clean title animations, and visual accents.",
    "url": "https://drive.google.com/file/d/1Db5AM9tSjAKnx4ZTo0vyNl2WXDIEVIWs/view?usp=drive_link",
    "thumbnail": "",
    "source": "drive"
  },
  {
    "id": "g-6",
    "title": "SAAS style animation",
    "category": "motion",
    "role": "Edit & Motion Graphic",
    "year": "2025",
    "orientation": "landscape",
    "color": "#cdbdff",
    "glyph": "06",
    "duration": "02:04",
    "featured": false,
    "description": "Trendy Saas style animation",
    "url": "https://drive.google.com/file/d/1zEA44EkSzTjFnFX_sQ9YLzC8GN4QGH_g/view?usp=drive_link",
    "thumbnail": "",
    "source": "drive"
  },
  {
    "id": "cut-ui",
    "title": "Ui demo",
    "category": "motion",
    "role": "UI Motion & Demo",
    "year": "2025",
    "orientation": "landscape",
    "color": "#cdbdff",
    "glyph": "UI",
    "duration": "00:30",
    "featured": true,
    "description": "Sleek product UI demo animation showcasing user workflow and micro-interactions.",
    "url": "https://drive.google.com/file/d/1LiD3QUp4JpCxYBGwf-a9VTeX4kCRky5k/view?usp=drive_link",
    "thumbnail": "assets/images/ui-demo-thumb.jpg",
    "source": "drive"
  },
  {
    "id": "g-5",
    "title": "Engaging reel edit for a Cafe",
    "category": "reels",
    "role": "Short-form Reel",
    "year": "2025",
    "orientation": "portrait",
    "color": "#bde8d5",
    "glyph": "05",
    "duration": "00:32",
    "featured": false,
    "description": "Fast-paced vertical edit built for social retention, sound design, and clean captions.",
    "url": "https://drive.google.com/file/d/1CnIUTCv1ZRUOEDOTpPSSMBOQrXQJUnMi/view?usp=drive_link",
    "thumbnail": "",
    "source": "drive"
  },
  {
    "id": "g-1",
    "title": "Promo Edit for Political Party",
    "category": "cinematic",
    "role": "Edit & VFX",
    "year": "2025",
    "orientation": "landscape",
    "color": "#bcdcff",
    "glyph": "01",
    "duration": "01:14",
    "featured": false,
    "description": "High-energy commercial cut with dynamic speed ramps and kinetic typography.",
    "url": "https://drive.google.com/file/d/1XM71ah5tXUZaPjTwJRnOOKmlz0aCpKE7/view?usp=drive_link",
    "thumbnail": "",
    "source": "drive"
  },
  {
    "id": "g-4",
    "title": "Edit and Animation for a client pitching for a event",
    "category": "reels",
    "role": "Edit and Animation",
    "year": "2025",
    "orientation": "landscape",
    "color": "#dfff62",
    "glyph": "04",
    "duration": "01:05",
    "featured": false,
    "description": "Edited and animated fully in Davinci Resolve",
    "url": "https://drive.google.com/file/d/1hzmlX8_Rxba2LrPK7w7un-ZrQUcF9lOk/view?usp=drive_link",
    "thumbnail": "",
    "source": "drive"
  },
  {
    "id": "g-10",
    "title": "Funky Style Reel Edit",
    "category": "reels",
    "role": "Short-form Reel",
    "year": "2025",
    "orientation": "portrait",
    "color": "#bcdcff",
    "glyph": "10",
    "duration": "00:28",
    "featured": false,
    "description": "Snappy creator video with hook-first pacing, zoom punch-ins, and animated subtitles.",
    "url": "https://drive.google.com/file/d/15ScMeTdfZKfy6sR9zW_lxu5K4yC7Pbqj/view?usp=drive_link",
    "thumbnail": "",
    "source": "drive"
  },
  {
    "id": "g-9",
    "title": "Event Promo Video Edit",
    "category": "cinematic",
    "role": "Edit",
    "year": "2025",
    "orientation": "landscape",
    "color": "#ff735f",
    "glyph": "09",
    "duration": "02:30",
    "featured": false,
    "description": "Engaging standard tier video edit for a client",
    "url": "https://drive.google.com/file/d/1UlTvjuIF4uoFnZf-6qaDiWZdLASxNw7I/view?usp=drive_link",
    "thumbnail": "",
    "source": "drive"
  },
  {
    "id": "g-12",
    "title": "Creative Food Reel Edit",
    "category": "reels",
    "role": "Short-form Edit",
    "year": "2024",
    "orientation": "portrait",
    "color": "#ff735f",
    "glyph": "12",
    "duration": "00:30",
    "featured": false,
    "description": "Edited a restro promo reel, with engaging text animations",
    "url": "https://drive.google.com/file/d/1_lIvYlmNc_9MFes3Evtx_BDbKVmmKHeU/view?usp=drive_link",
    "thumbnail": "",
    "source": "drive"
  },
  {
    "id": "g-7",
    "title": "Showcase Reel for agency I work on.",
    "category": "motion",
    "role": "Edit & VFX",
    "year": "2024",
    "orientation": "landscape",
    "color": "#bde8d5",
    "glyph": "07",
    "duration": "01:22",
    "featured": false,
    "description": "",
    "url": "https://drive.google.com/file/d/120xmWrSLPbzUh7oYMwkh5C048W1mkw1a/view?usp=drive_link",
    "thumbnail": "",
    "source": "drive"
  }
];

const CATEGORIES = [
  { id: "all", label: "Everything" },
  { id: "reels", label: "Reels & Shorts" },
  { id: "cinematic", label: "Cinematic & Brand" },
  { id: "colorgrading", label: "Color Grading" },
  { id: "motion", label: "Motion & VFX" }
];
