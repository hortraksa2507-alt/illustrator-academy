/* ==========================================================
   ILLUSTRATOR ACADEMY — main.js
   All JavaScript for index.html, course-01.html, lesson-01-01.html
   ========================================================== */

'use strict';

/* ── TELEGRAM MINI APP ─────────────────────────────────────
   Initialise the WebApp SDK when running inside Telegram.
   Safe no-op when opened in a regular browser.
   ─────────────────────────────────────────────────────── */
(function initTelegramWebApp() {
  const tg = window.Telegram?.WebApp;
  if (!tg) return;

  tg.ready();    // Tell Telegram the app has loaded
  tg.expand();   // Request full-screen height

  // Apply Telegram's colour scheme so the site blends in
  const root = document.documentElement;
  if (tg.colorScheme === 'dark') {
    root.setAttribute('data-tg-theme', 'dark');
  }

  // Show the Telegram Back Button on course / lesson pages
  if (tg.BackButton && window.location.pathname !== '/' && !window.location.pathname.endsWith('index.html')) {
    tg.BackButton.show();
    tg.BackButton.onClick(() => history.back());
  }
})();

/* ── ACCESS STATE — all content is free and open ── */
window.isSubscribed = true;

/* ==========================================================
   COURSE DATA
   ========================================================== */
const COURSES = [
  {
    id: 1,
    title: "Workspace & Artboard Essentials",
    desc: "Navigate the Illustrator interface with confidence. Explore every panel, toolbar, and artboard setting — from document setup and rulers to guides, grids, and workspace customization for a distraction-free workflow.",
    level: "Beginner",
    topic: "Interface",
    lessons: 8,
    duration: "45 min",
    quizzes: 1,
    videoId: "Ib8UBwu3yGA",
    instructor: "Envato Tuts+",
    lessonPreview: "1. Introduction to the Illustrator Interface &nbsp;·&nbsp; 2. Setting Up Your Workspace &nbsp;·&nbsp; 3. Understanding Artboards",
    swatch: "linear-gradient(135deg,#1e2a35 0%,#111d26 100%)",
    swatchColor: "#1e2a35",
    url: "course-01.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Workspace panels -->
      <rect x="6" y="10" width="68" height="60" rx="4" stroke="white" stroke-width="1.5" fill="none" opacity="0.3"/>
      <!-- Toolbar left -->
      <rect x="6" y="10" width="12" height="60" fill="rgba(255,255,255,0.05)" rx="3"/>
      <circle cx="12" cy="22" r="2.5" fill="white" opacity="0.5"/>
      <circle cx="12" cy="31" r="2.5" fill="white" opacity="0.3"/>
      <circle cx="12" cy="40" r="2.5" fill="white" opacity="0.3"/>
      <circle cx="12" cy="49" r="2.5" fill="white" opacity="0.3"/>
      <!-- Properties panel right -->
      <rect x="58" y="10" width="16" height="60" fill="rgba(255,255,255,0.04)" rx="3"/>
      <line x1="60" y1="22" x2="72" y2="22" stroke="white" stroke-width="1" opacity="0.3"/>
      <line x1="60" y1="28" x2="72" y2="28" stroke="white" stroke-width="1" opacity="0.2"/>
      <rect x="60" y="33" width="12" height="3" rx="1" fill="white" opacity="0.2"/>
      <!-- Artboard dashed border -->
      <rect x="22" y="18" width="32" height="44" rx="2" stroke="white" stroke-width="1.5" stroke-dasharray="4 3" fill="none" opacity="0.8"/>
      <!-- Artboard label -->
      <rect x="22" y="12" width="18" height="5" rx="1" fill="rgba(255,255,255,0.08)"/>
      <!-- Ruler top -->
      <line x1="22" y1="10" x2="54" y2="10" stroke="white" stroke-width="0.5" opacity="0.5"/>
      <line x1="22" y1="10" x2="22" y2="13" stroke="white" stroke-width="0.5" opacity="0.5"/>
      <line x1="38" y1="10" x2="38" y2="12" stroke="white" stroke-width="0.5" opacity="0.5"/>
      <line x1="54" y1="10" x2="54" y2="13" stroke="white" stroke-width="0.5" opacity="0.5"/>
      <!-- Guide line -->
      <line x1="38" y1="18" x2="38" y2="62" stroke="#60a5fa" stroke-width="0.8" opacity="0.4" stroke-dasharray="3 3"/>
      <!-- Shape on artboard -->
      <rect x="27" y="26" width="20" height="14" rx="2" stroke="white" stroke-width="1.2" fill="none" opacity="0.6"/>
    </svg>`
  },
  {
    id: 2,
    title: "Shapes, Lines & Basic Paths",
    desc: "Build rock-solid vector fundamentals. Master every shape tool, discover path operations, and harness boolean tools — Unite, Minus Front, Intersect — to construct complex forms from simple geometry.",
    level: "Beginner",
    topic: "Drawing",
    lessons: 10,
    duration: "55 min",
    quizzes: 2,
    videoId: "AMqc3sRQ_-M",
    instructor: "Adobe Creative Cloud",
    lessonPreview: "1. Shape Tools Overview &nbsp;·&nbsp; 2. Rectangle, Ellipse &amp; Star Tools &nbsp;·&nbsp; 3. Polygon &amp; Line Segment Tools",
    swatch: "linear-gradient(135deg,#1a3a2a 0%,#0f2218 100%)",
    swatchColor: "#1a3a2a",
    url: "course-02.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Bezier path -->
      <path d="M14 62 C14 40 28 20 40 18 C52 16 64 34 64 46" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.9"/>
      <!-- Handles -->
      <line x1="14" y1="62" x2="14" y2="40" stroke="white" stroke-width="1" opacity="0.4"/>
      <line x1="40" y1="18" x2="28" y2="20" stroke="white" stroke-width="1" opacity="0.4"/>
      <line x1="40" y1="18" x2="52" y2="16" stroke="white" stroke-width="1" opacity="0.4"/>
      <line x1="64" y1="46" x2="64" y2="34" stroke="white" stroke-width="1" opacity="0.4"/>
      <!-- Handle endpoints -->
      <circle cx="14" cy="40" r="3" fill="none" stroke="white" stroke-width="1.2" opacity="0.5"/>
      <circle cx="28" cy="20" r="3" fill="none" stroke="white" stroke-width="1.2" opacity="0.5"/>
      <circle cx="52" cy="16" r="3" fill="none" stroke="white" stroke-width="1.2" opacity="0.5"/>
      <circle cx="64" cy="34" r="3" fill="none" stroke="white" stroke-width="1.2" opacity="0.5"/>
      <!-- Anchor points (diamond) -->
      <rect x="10" y="58" width="8" height="8" transform="rotate(45 14 62)" fill="none" stroke="white" stroke-width="1.5" opacity="0.9"/>
      <rect x="36" y="14" width="8" height="8" transform="rotate(45 40 18)" fill="none" stroke="white" stroke-width="1.5" opacity="0.9"/>
      <rect x="60" y="42" width="8" height="8" transform="rotate(45 64 46)" fill="none" stroke="white" stroke-width="1.5" opacity="0.9"/>
      <!-- Shape overlay -->
      <polygon points="20,55 40,25 60,55" stroke="white" stroke-width="1" fill="none" opacity="0.2"/>
    </svg>`
  },
  {
    id: 3,
    title: "Color, Gradients & Swatches",
    desc: "Master professional color theory inside Illustrator. Learn RGB vs CMYK workflows, build and organize custom swatches, apply linear and radial gradients, and use the Color Guide to build harmonious palettes.",
    level: "Beginner",
    topic: "Color",
    lessons: 12,
    duration: "1.2 hr",
    quizzes: 1,
    videoId: "SXkt7BVENYc",
    instructor: "Envato Tuts+",
    lessonPreview: "1. Understanding Color in Illustrator &nbsp;·&nbsp; 2. RGB vs CMYK — When to Use Each &nbsp;·&nbsp; 3. Fill &amp; Stroke Fundamentals",
    swatch: "linear-gradient(135deg,#4a1a2a 0%,#2d0f19 100%)",
    swatchColor: "#4a1a2a",
    url: "course-03.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Color wheel segments -->
      <circle cx="40" cy="38" r="22" stroke="white" stroke-width="1.5" fill="none" opacity="0.3"/>
      <path d="M40 16 A22 22 0 0 1 59 49 L40 38 Z" fill="rgba(255,100,100,0.3)" stroke="rgba(255,100,100,0.5)" stroke-width="0.8"/>
      <path d="M59 49 A22 22 0 0 1 21 49 L40 38 Z" fill="rgba(100,255,100,0.3)" stroke="rgba(100,255,100,0.5)" stroke-width="0.8"/>
      <path d="M21 49 A22 22 0 0 1 40 16 L40 38 Z" fill="rgba(100,100,255,0.3)" stroke="rgba(100,100,255,0.5)" stroke-width="0.8"/>
      <circle cx="40" cy="38" r="8" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.05)"/>
      <!-- Swatch row -->
      <rect x="8" y="66" width="10" height="8" rx="2" fill="#ff6464" opacity="0.8"/>
      <rect x="20" y="66" width="10" height="8" rx="2" fill="#ffa500" opacity="0.8"/>
      <rect x="32" y="66" width="10" height="8" rx="2" fill="#ffec64" opacity="0.8"/>
      <rect x="44" y="66" width="10" height="8" rx="2" fill="#64ff64" opacity="0.8"/>
      <rect x="56" y="66" width="10" height="8" rx="2" fill="#6464ff" opacity="0.8"/>
      <rect x="68" y="66" width="4" height="8" rx="2" fill="#ff64ff" opacity="0.8"/>
    </svg>`
  },
  {
    id: 4,
    title: "Pen Tool Mastery",
    desc: "The cornerstone of professional vector work. Build complete mastery of anchor points, bézier handles, smooth vs. corner points, and path editing — then apply it to trace any reference with pixel-perfect precision.",
    level: "Intermediate",
    topic: "Drawing",
    lessons: 15,
    duration: "1.5 hr",
    quizzes: 2,
    videoId: "Rk-JGsriJ4o",
    instructor: "Logos By Nick",
    lessonPreview: "1. Pen Tool Introduction &nbsp;·&nbsp; 2. Drawing Straight Lines &amp; Closed Shapes &nbsp;·&nbsp; 3. Smooth Points &amp; Curved Paths",
    swatch: "linear-gradient(135deg,#2a1a3d 0%,#180f27 100%)",
    swatchColor: "#2a1a3d",
    url: "course-04.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Pen cursor -->
      <g transform="translate(10,8)">
        <path d="M8 4 L12 0 L20 8 L12 16 L8 12 L4 16 L0 12 Z" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.1)"/>
        <line x1="8" y1="12" x2="4" y2="20" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="20" cy="8" r="2" fill="white" opacity="0.8"/>
      </g>
      <!-- Curved path being traced -->
      <path d="M18 58 C18 44 30 28 44 24 C58 20 68 36 68 50" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.7"/>
      <!-- Handles -->
      <line x1="18" y1="58" x2="18" y2="44" stroke="white" stroke-width="1" opacity="0.4"/>
      <line x1="44" y1="24" x2="30" y2="28" stroke="white" stroke-width="1" opacity="0.4"/>
      <line x1="44" y1="24" x2="58" y2="20" stroke="white" stroke-width="1" opacity="0.4"/>
      <!-- Anchor points -->
      <rect x="14" y="54" width="8" height="8" transform="rotate(45 18 58)" fill="none" stroke="#ff8c00" stroke-width="1.5"/>
      <rect x="40" y="20" width="8" height="8" transform="rotate(45 44 24)" fill="none" stroke="white" stroke-width="1.2" opacity="0.8"/>
      <!-- Handle dots -->
      <circle cx="30" cy="28" r="3" fill="none" stroke="white" stroke-width="1" opacity="0.5"/>
      <circle cx="58" cy="20" r="3" fill="none" stroke="white" stroke-width="1" opacity="0.5"/>
      <circle cx="18" cy="44" r="3" fill="none" stroke="white" stroke-width="1" opacity="0.5"/>
    </svg>`
  },
  {
    id: 5,
    title: "Typography & Text Effects",
    desc: "Set type like a professional. Work with point type, area type, and type on a path. Explore OpenType features, character styles, and create stunning outlined, gradient, and 3D text effects.",
    level: "Intermediate",
    topic: "Typography",
    lessons: 11,
    duration: "1.1 hr",
    quizzes: 1,
    videoId: "sZ4qomtbyGg",
    instructor: "Satori Graphics",
    lessonPreview: "1. Point Type vs Area Type &nbsp;·&nbsp; 2. Text Formatting: Fonts, Size &amp; Leading &nbsp;·&nbsp; 3. Character &amp; Paragraph Styles",
    swatch: "linear-gradient(135deg,#3d2a10 0%,#271a08 100%)",
    swatchColor: "#3d2a10",
    url: "course-05.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Large Aa -->
      <text x="10" y="54" font-family="Georgia,serif" font-size="48" fill="none" stroke="white" stroke-width="1.5" opacity="0.9">Aa</text>
      <!-- Type on path arc -->
      <path id="textarc" d="M8 72 Q40 52 72 72" stroke="white" stroke-width="1" fill="none" opacity="0.4" stroke-dasharray="3 3"/>
      <!-- Small text dots on path -->
      <circle cx="12" cy="70" r="1.5" fill="white" opacity="0.4"/>
      <circle cx="24" cy="64" r="1.5" fill="white" opacity="0.4"/>
      <circle cx="40" cy="60" r="1.5" fill="white" opacity="0.4"/>
      <circle cx="56" cy="64" r="1.5" fill="white" opacity="0.4"/>
      <circle cx="68" cy="70" r="1.5" fill="white" opacity="0.4"/>
    </svg>`
  },
  {
    id: 6,
    title: "Layers, Groups & Workflow",
    desc: "Organize complex artwork like a professional studio. Master the Layers panel, sub-layers, group isolation mode, clipping masks, compound paths, and smart naming conventions that keep large files manageable.",
    level: "Intermediate",
    topic: "Workflow",
    lessons: 9,
    duration: "50 min",
    quizzes: 1,
    videoId: "GeNGbvi1WDU",
    instructor: "Yes I'm a Designer",
    lessonPreview: "1. Layers Panel Overview &nbsp;·&nbsp; 2. Creating, Naming &amp; Organizing Layers &nbsp;·&nbsp; 3. Layer Stacking Order &amp; Color Labels",
    swatch: "linear-gradient(135deg,#283020 0%,#181e13 100%)",
    swatchColor: "#283020",
    url: "course-06.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Layers panel mockup -->
      <!-- Layer 3 (bottom) -->
      <rect x="10" y="52" width="60" height="14" rx="3" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.04)" opacity="0.5"/>
      <rect x="14" y="56" width="10" height="6" rx="1" fill="rgba(255,255,255,0.1)"/>
      <line x1="28" y1="60" x2="50" y2="60" stroke="white" stroke-width="1" opacity="0.3"/>
      <circle cx="64" cy="59" r="2.5" fill="rgba(255,255,255,0.2)"/>
      <!-- Layer 2 (middle) -->
      <rect x="10" y="36" width="60" height="14" rx="3" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.06)" opacity="0.7"/>
      <rect x="14" y="40" width="10" height="6" rx="1" fill="rgba(100,200,100,0.2)"/>
      <line x1="28" y1="44" x2="50" y2="44" stroke="white" stroke-width="1" opacity="0.5"/>
      <circle cx="64" cy="43" r="2.5" fill="rgba(100,200,100,0.4)"/>
      <!-- Layer 1 (top, active) -->
      <rect x="10" y="20" width="60" height="14" rx="3" stroke="white" stroke-width="1.5" fill="rgba(255,140,0,0.1)" opacity="1"/>
      <rect x="14" y="24" width="10" height="6" rx="1" fill="rgba(255,140,0,0.3)"/>
      <line x1="28" y1="28" x2="50" y2="28" stroke="white" stroke-width="1" opacity="0.8"/>
      <circle cx="64" cy="27" r="2.5" fill="rgba(255,140,0,0.6)"/>
      <!-- Expand arrow -->
      <path d="M12 27 L16 24 L12 21" stroke="white" stroke-width="1" opacity="0.5" fill="none"/>
    </svg>`
  },
  {
    id: 7,
    title: "Gradient Mesh & Realism",
    desc: "Create photorealistic vector shading using the Gradient Mesh tool. Learn to place and edit mesh points, blend precise color transitions, and add dimension and depth that mimics real-world lighting and materials.",
    level: "Intermediate",
    topic: "Color",
    lessons: 13,
    duration: "1.3 hr",
    quizzes: 2,
    videoId: "umaD8qoiIcY",
    instructor: "Spoon Graphics",
    lessonPreview: "1. What is Gradient Mesh? &nbsp;·&nbsp; 2. Creating Your First Mesh Object &nbsp;·&nbsp; 3. Adding &amp; Removing Mesh Points",
    swatch: "linear-gradient(135deg,#2a2535 0%,#1a1525 100%)",
    swatchColor: "#2a2535",
    url: "course-07.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Mesh shape (ellipse) -->
      <ellipse cx="40" cy="42" rx="28" ry="24" stroke="white" stroke-width="1.5" fill="none" opacity="0.4"/>
      <!-- Mesh grid lines horizontal -->
      <path d="M12 42 Q26 34 40 42 Q54 50 68 42" stroke="white" stroke-width="0.8" fill="none" opacity="0.6"/>
      <path d="M14 34 Q27 28 40 34 Q53 40 66 34" stroke="white" stroke-width="0.8" fill="none" opacity="0.4"/>
      <path d="M16 50 Q28 56 40 50 Q52 44 64 50" stroke="white" stroke-width="0.8" fill="none" opacity="0.4"/>
      <!-- Mesh grid lines vertical -->
      <path d="M40 18 Q34 30 40 42 Q46 54 40 66" stroke="white" stroke-width="0.8" fill="none" opacity="0.6"/>
      <path d="M28 20 Q24 30 26 42 Q28 52 30 60" stroke="white" stroke-width="0.8" fill="none" opacity="0.4"/>
      <path d="M52 20 Q56 30 54 42 Q52 52 50 60" stroke="white" stroke-width="0.8" fill="none" opacity="0.4"/>
      <!-- Mesh nodes -->
      <circle cx="40" cy="42" r="3" fill="white" opacity="0.8"/>
      <circle cx="26" cy="42" r="2.5" fill="white" opacity="0.5"/>
      <circle cx="54" cy="42" r="2.5" fill="white" opacity="0.5"/>
      <circle cx="40" cy="30" r="2.5" fill="white" opacity="0.5"/>
      <circle cx="40" cy="54" r="2.5" fill="white" opacity="0.5"/>
      <!-- Gradient indicator -->
      <defs>
        <radialGradient id="meshGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff8c00" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#ff8c00" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="38" rx="14" ry="12" fill="url(#meshGlow)"/>
    </svg>`
  },
  {
    id: 8,
    title: "Logo Design from Scratch",
    desc: "Design professional, scalable logos from concept to final delivery. Cover ideation, sketch-to-vector workflows, building logo variations, and packaging files for real client handoff — in industry-standard formats.",
    level: "Advanced",
    topic: "Branding",
    lessons: 20,
    duration: "2.5 hr",
    quizzes: 3,
    videoId: "6jQxI06lM4k",
    instructor: "Logos By Nick",
    lessonPreview: "1. Logo Design Fundamentals &nbsp;·&nbsp; 2. Research &amp; Moodboard Creation &nbsp;·&nbsp; 3. Sketching Logo Concepts",
    swatch: "linear-gradient(135deg,#ff8c00 0%,#e06400 100%)",
    swatchColor: "#c85000",
    url: "course-08.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Abstract logo geometry -->
      <!-- Outer hexagon -->
      <polygon points="40,10 62,23 62,49 40,62 18,49 18,23" stroke="white" stroke-width="2" fill="none" opacity="0.9"/>
      <!-- Inner triangle up -->
      <polygon points="40,22 54,46 26,46" stroke="white" stroke-width="1.5" fill="none" opacity="0.7"/>
      <!-- Inner triangle down -->
      <polygon points="40,50 54,26 26,26" stroke="white" stroke-width="1.5" fill="none" opacity="0.4"/>
      <!-- Center mark -->
      <circle cx="40" cy="36" r="4" fill="white" opacity="0.9"/>
    </svg>`
  },
  {
    id: 9,
    title: "Icon Design & UI Assets",
    desc: "Build pixel-perfect icon sets used by real products. Work on an icon grid, maintain visual weight and consistency across a set, use Symbol libraries for reuse, and export production-ready SVG assets for any screen.",
    level: "Advanced",
    topic: "UI Design",
    lessons: 18,
    duration: "2 hr",
    quizzes: 2,
    videoId: "YvF_pEZiuzU",
    instructor: "Yes I'm a Designer",
    lessonPreview: "1. Icon Design Principles &nbsp;·&nbsp; 2. Setting Up the Icon Grid &nbsp;·&nbsp; 3. Visual Weight &amp; Optical Alignment",
    swatch: "linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)",
    swatchColor: "#1a1a2e",
    url: "course-09.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- 2x2 icon grid -->
      <!-- Icon 1: Home -->
      <rect x="10" y="10" width="26" height="26" rx="4" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.04)"/>
      <path d="M17 25 L23 18 L29 25 L29 31 L17 31 Z" stroke="white" stroke-width="1.2" fill="none" opacity="0.7"/>
      <rect x="21" y="27" width="4" height="4" fill="white" opacity="0.4"/>
      <!-- Icon 2: Star -->
      <rect x="44" y="10" width="26" height="26" rx="4" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.04)"/>
      <polygon points="57,16 59,22 65,22 60,26 62,32 57,28 52,32 54,26 49,22 55,22" stroke="white" stroke-width="1" fill="none" opacity="0.7"/>
      <!-- Icon 3: Settings -->
      <rect x="10" y="44" width="26" height="26" rx="4" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.04)"/>
      <circle cx="23" cy="57" r="5" stroke="white" stroke-width="1.2" fill="none" opacity="0.7"/>
      <circle cx="23" cy="57" r="2" fill="white" opacity="0.4"/>
      <line x1="23" y1="49" x2="23" y2="51" stroke="white" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
      <line x1="23" y1="63" x2="23" y2="65" stroke="white" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
      <!-- Icon 4: Grid -->
      <rect x="44" y="44" width="26" height="26" rx="4" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.04)"/>
      <rect x="48" y="48" width="7" height="7" rx="1" fill="white" opacity="0.5"/>
      <rect x="57" y="48" width="7" height="7" rx="1" fill="white" opacity="0.5"/>
      <rect x="48" y="57" width="7" height="7" rx="1" fill="white" opacity="0.5"/>
      <rect x="57" y="57" width="7" height="7" rx="1" fill="white" opacity="0.5"/>
    </svg>`
  },
  {
    id: 10,
    title: "Pattern Design & Repeating Art",
    desc: "Create seamless, print-ready patterns for textiles, packaging, and digital products. Use the Pattern Options panel to build complex repeating motifs with Grid, Brick, and Hex tile types — then export for any medium.",
    level: "Advanced",
    topic: "Pattern",
    lessons: 14,
    duration: "1.4 hr",
    quizzes: 2,
    videoId: "8hTHexeJYFc",
    instructor: "Spoon Graphics",
    lessonPreview: "1. Introduction to Pattern Design &nbsp;·&nbsp; 2. The Pattern Options Panel &nbsp;·&nbsp; 3. Grid Tile Type",
    swatch: "linear-gradient(135deg,#0f2e30 0%,#081c1e 100%)",
    swatchColor: "#0f2e30",
    url: "course-10.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Repeating tile pattern -->
      <!-- Row 1 -->
      <polygon points="20,10 28,18 20,26 12,18" stroke="white" stroke-width="1.2" fill="none" opacity="0.8"/>
      <polygon points="40,10 48,18 40,26 32,18" stroke="white" stroke-width="1.2" fill="none" opacity="0.8"/>
      <polygon points="60,10 68,18 60,26 52,18" stroke="white" stroke-width="1.2" fill="none" opacity="0.8"/>
      <!-- Row 2 offset -->
      <polygon points="10,26 18,34 10,42 2,34" stroke="white" stroke-width="1" fill="none" opacity="0.4"/>
      <polygon points="30,26 38,34 30,42 22,34" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.05)" opacity="0.8"/>
      <polygon points="50,26 58,34 50,42 42,34" stroke="white" stroke-width="1.2" fill="rgba(255,255,255,0.05)" opacity="0.8"/>
      <polygon points="70,26 78,34 70,42 62,34" stroke="white" stroke-width="1" fill="none" opacity="0.4"/>
      <!-- Row 3 -->
      <polygon points="20,42 28,50 20,58 12,50" stroke="white" stroke-width="1.2" fill="none" opacity="0.8"/>
      <polygon points="40,42 48,50 40,58 32,50" stroke="white" stroke-width="1.2" fill="none" opacity="0.8"/>
      <polygon points="60,42 68,50 60,58 52,50" stroke="white" stroke-width="1.2" fill="none" opacity="0.8"/>
      <!-- Row 4 partial -->
      <polygon points="30,58 38,66 30,74 22,66" stroke="white" stroke-width="1" fill="none" opacity="0.4"/>
      <polygon points="50,58 58,66 50,74 42,66" stroke="white" stroke-width="1" fill="none" opacity="0.4"/>
      <!-- Center accent -->
      <circle cx="40" cy="34" r="4" fill="#ff8c00" opacity="0.6"/>
    </svg>`
  },
  {
    id: 11,
    title: "Print Design & Production",
    desc: "Prepare client-ready artwork for professional print. Master bleeds, crop marks, spot vs. process color, ICC color profiles, packaging dielines, and exporting press-ready PDFs that printers accept first-time.",
    level: "Advanced",
    topic: "Print",
    lessons: 16,
    duration: "1.8 hr",
    quizzes: 2,
    videoId: "HvTqMxI-MPI",
    instructor: "Adobe Creative Cloud",
    lessonPreview: "1. Print Design Workflow Overview &nbsp;·&nbsp; 2. Document Setup for Print &nbsp;·&nbsp; 3. Bleeds — What They Are &amp; Why They Matter",
    swatch: "linear-gradient(135deg,#3a2010 0%,#241308 100%)",
    swatchColor: "#3a2010",
    url: "course-11.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Main document -->
      <rect x="18" y="14" width="44" height="54" rx="2" stroke="white" stroke-width="1.5" fill="none" opacity="0.8"/>
      <!-- Bleed area (dashed) -->
      <rect x="12" y="8" width="56" height="66" rx="1" stroke="white" stroke-width="0.8" stroke-dasharray="3 3" fill="none" opacity="0.3"/>
      <!-- Crop marks -->
      <line x1="4" y1="8" x2="10" y2="8" stroke="white" stroke-width="1.2" opacity="0.6"/>
      <line x1="8" y1="4" x2="8" y2="10" stroke="white" stroke-width="1.2" opacity="0.6"/>
      <line x1="70" y1="8" x2="76" y2="8" stroke="white" stroke-width="1.2" opacity="0.6"/>
      <line x1="72" y1="4" x2="72" y2="10" stroke="white" stroke-width="1.2" opacity="0.6"/>
      <line x1="4" y1="74" x2="10" y2="74" stroke="white" stroke-width="1.2" opacity="0.6"/>
      <line x1="8" y1="70" x2="8" y2="76" stroke="white" stroke-width="1.2" opacity="0.6"/>
      <line x1="70" y1="74" x2="76" y2="74" stroke="white" stroke-width="1.2" opacity="0.6"/>
      <line x1="72" y1="70" x2="72" y2="76" stroke="white" stroke-width="1.2" opacity="0.6"/>
      <!-- Content lines -->
      <line x1="24" y1="26" x2="56" y2="26" stroke="white" stroke-width="1.2" opacity="0.5"/>
      <line x1="24" y1="34" x2="56" y2="34" stroke="white" stroke-width="1" opacity="0.4"/>
      <line x1="24" y1="40" x2="48" y2="40" stroke="white" stroke-width="1" opacity="0.3"/>
      <!-- Color bar -->
      <rect x="24" y="52" width="10" height="8" rx="1" fill="rgba(255,100,100,0.5)"/>
      <rect x="36" y="52" width="10" height="8" rx="1" fill="rgba(100,255,100,0.5)"/>
      <rect x="48" y="52" width="10" height="8" rx="1" fill="rgba(100,100,255,0.5)"/>
    </svg>`
  },
  {
    id: 12,
    title: "Advanced Illustration Techniques",
    desc: "Develop a complete digital illustration from initial concept to final finish. Deep-dive into blending modes, opacity masks, texture overlays, Live Paint, and a professional multi-format export workflow.",
    level: "Advanced",
    topic: "Illustration",
    lessons: 22,
    duration: "3 hr",
    quizzes: 3,
    videoId: "O7rp0xQV504",
    instructor: "Dansky",
    lessonPreview: "1. Advanced Illustration Workflow &nbsp;·&nbsp; 2. Reference &amp; Composition Setup &nbsp;·&nbsp; 3. Blocking in Shapes &amp; Values",
    swatch: "linear-gradient(135deg,#3a0f0f 0%,#240808 100%)",
    swatchColor: "#3a0f0f",
    url: "course-12.html",
    icon: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Complex illustration layers -->
      <!-- Background shape -->
      <path d="M10 60 C10 40 20 20 40 16 C60 12 72 30 72 50 C72 65 60 70 40 70 C20 70 10 70 10 60 Z" stroke="white" stroke-width="1" fill="none" opacity="0.2"/>
      <!-- Mid layer -->
      <path d="M16 56 C16 42 26 24 40 22 C54 20 66 36 66 52" stroke="white" stroke-width="1.5" fill="none" opacity="0.5" stroke-linecap="round"/>
      <!-- Main outline -->
      <path d="M22 52 C22 40 30 28 40 26 C50 24 60 36 60 50" stroke="white" stroke-width="2" fill="none" opacity="0.9" stroke-linecap="round"/>
      <!-- Detail paths -->
      <path d="M32 44 C34 38 40 34 46 36" stroke="white" stroke-width="1" fill="none" opacity="0.5" stroke-linecap="round"/>
      <path d="M28 52 C32 48 40 46 50 50" stroke="white" stroke-width="1" fill="none" opacity="0.4" stroke-linecap="round"/>
      <!-- Opacity layer circles -->
      <circle cx="34" cy="38" r="6" stroke="white" stroke-width="1" fill="rgba(255,255,255,0.05)" opacity="0.4"/>
      <circle cx="48" cy="42" r="8" stroke="white" stroke-width="1" fill="rgba(255,255,255,0.05)" opacity="0.4"/>
      <!-- Anchor points -->
      <circle cx="40" cy="26" r="3" fill="#ff8c00" opacity="0.8"/>
      <circle cx="22" cy="52" r="2.5" fill="white" opacity="0.5"/>
      <circle cx="60" cy="50" r="2.5" fill="white" opacity="0.5"/>
    </svg>`
  }
];

/* ==========================================================
   STATE
   ========================================================== */
let activeLevel = 'all';
let activeTopic = 'all';
let isListView  = false;

/* ==========================================================
   RENDER COURSES
   ========================================================== */
function render() {
  const grid  = document.getElementById('courses-grid');
  const empty = document.getElementById('empty-state');
  const countDisplay = document.getElementById('count-display');

  if (!grid) return;

  const filtered = COURSES.filter(c => {
    const lvlOk   = activeLevel === 'all' || c.level === activeLevel;
    const topicOk = activeTopic === 'all' || c.topic === activeTopic;
    return lvlOk && topicOk;
  });

  grid.innerHTML = '';

  /* Grammar fix: singular/plural */
  const countText = `<strong>${filtered.length}</strong> ${filtered.length === 1 ? 'course' : 'courses'}`;
  countDisplay.innerHTML = countText;

  /* Empty state: only show when count === 0 AND filters are active */
  const filtersActive = activeLevel !== 'all' || activeTopic !== 'all';
  if (filtered.length === 0 && filtersActive) {
    empty.classList.add('visible');
    return;
  }
  empty.classList.remove('visible');

  filtered.forEach((c, i) => {
    const badgeClass = {
      Beginner:     'badge--beginner',
      Intermediate: 'badge--intermediate',
      Advanced:     'badge--advanced'
    }[c.level];

    /* No locked overlay — all content is free */
    const lockedHTML = '';

    const card = document.createElement('a');
    card.className = 'course-card';
    card.href = c.url || '#';
    card.style.animationDelay = `${i * 0.05}s`;

    if (!c.url) {
      card.href = '#';
      card.addEventListener('click', e => {
        e.preventDefault();
        showComingSoon(c.title);
      });
    } else if (c.url === 'course-01.html') {
      card.href = 'course-01.html';
    }

    card.innerHTML = `
      <div class="card-thumb">
        <div class="card-thumb__bg" style="background:${c.swatch}"></div>
        <div class="card-thumb__overlay"></div>
        <div class="card-thumb__icon">${c.icon}</div>
        ${lockedHTML}
        <span class="card-level-badge ${badgeClass}">${c.level}</span>
      </div>
      <div class="card-body">
        <div class="card-tags">
          <span class="tag">${c.topic}</span>
          ${c.instructor ? `<span class="tag tag--instructor" title="Curated from ${c.instructor}">▶ ${c.instructor}</span>` : ''}
        </div>
        <div class="card-title">${c.title}</div>
        <div class="card-desc">${c.desc}</div>
        <div class="card-lesson-preview">
          ${c.lessonPreview}
        </div>
        <div class="card-meta">
          <div class="meta-item">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><rect x="1" y="2" width="11" height="9" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M1 5h11" stroke="currentColor" stroke-width="1.2"/><path d="M4 1v2M9 1v2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
            ${c.lessons} lessons
          </div>
          <div class="meta-item">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" stroke-width="1.2"/><path d="M6.5 3.5v3l2 1.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
            ${c.duration}
          </div>
          ${c.quizzes ? `
          <div class="meta-item">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" stroke-width="1.2"/><path d="M4.5 5.5C4.5 4.4 5.4 3.5 6.5 3.5s2 .9 2 2c0 1-.7 1.5-1.5 1.9V8.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="6.5" cy="10" r=".8" fill="currentColor"/></svg>
            ${c.quizzes} quiz${c.quizzes > 1 ? 'zes' : ''}
          </div>` : ''}
          <span class="card-cta">
            View course
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </div>
      </div>`;

    grid.appendChild(card);
  });

  /* Re-apply list view if active */
  if (isListView) {
    grid.classList.add('list-view');
  }
}

/* "Coming soon" toast */
function showComingSoon(title) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position:fixed;bottom:90px;left:50%;transform:translateX(-50%);
      background:#272319;border:1px solid rgba(255,140,0,0.3);
      color:#f5f0eb;font-family:'DM Sans',sans-serif;font-size:14px;
      padding:12px 24px;border-radius:8px;z-index:500;
      white-space:nowrap;opacity:0;transition:opacity 0.2s ease;
      box-shadow:0 8px 32px rgba(0,0,0,0.5);
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = `"${title}" — Coming soon!`;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2800);
}

/* ==========================================================
   FILTERS
   ========================================================== */
function initFilters() {
  document.querySelectorAll('.filter-item').forEach(item => {
    item.addEventListener('click', () => {
      const filterType = item.dataset.filter;
      const value = item.dataset.value;

      document.querySelectorAll(`.filter-item[data-filter="${filterType}"]`)
        .forEach(el => el.classList.remove('active'));
      item.classList.add('active');

      if (filterType === 'level') activeLevel = value;
      if (filterType === 'topic') activeTopic = value;

      const clearBtn = document.getElementById('clear-btn');
      if (clearBtn) {
        if (activeLevel !== 'all' || activeTopic !== 'all') {
          clearBtn.classList.add('visible');
        } else {
          clearBtn.classList.remove('visible');
        }
      }

      render();
    });
  });

  const clearBtn = document.getElementById('clear-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      activeLevel = 'all';
      activeTopic = 'all';
      document.querySelectorAll('.filter-item').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('.filter-item[data-value="all"]').forEach(el => el.classList.add('active'));
      clearBtn.classList.remove('visible');
      render();
    });
  }
}

/* ==========================================================
   VIEW TOGGLE
   ========================================================== */
function initViewToggle() {
  const gridBtn = document.getElementById('grid-btn');
  const listBtn = document.getElementById('list-btn');
  const grid    = document.getElementById('courses-grid');
  if (!gridBtn || !listBtn || !grid) return;

  gridBtn.addEventListener('click', () => {
    isListView = false;
    grid.classList.remove('list-view');
    gridBtn.classList.add('active');
    listBtn.classList.remove('active');
  });

  listBtn.addEventListener('click', () => {
    isListView = true;
    grid.classList.add('list-view');
    listBtn.classList.add('active');
    gridBtn.classList.remove('active');
  });
}

/* ==========================================================
   STICKY NAV ON SCROLL
   ========================================================== */
function initStickyNav() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 80) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================
   HAMBURGER MENU
   ========================================================== */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  /* Close on link click */
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* Close on outside click */
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================
   COUNT-UP ANIMATION (stats bar)
   ========================================================== */
function initCountUp() {
  const statEls = document.querySelectorAll('.stat__value[data-target]');
  if (!statEls.length) return;

  const animate = (el) => {
    const raw    = el.dataset.target;
    const suffix = raw.replace(/[\d.]/g, '');
    const num    = parseFloat(raw);
    const dur    = 1200;
    const start  = performance.now();

    const step = (now) => {
      const t   = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const cur  = (num * ease);
      el.textContent = (cur % 1 === 0 || t < 1)
        ? Math.round(cur) + suffix
        : cur.toFixed(1) + suffix;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = raw;
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statEls.forEach(el => observer.observe(el));
}

/* ==========================================================
   BACK TO TOP
   ========================================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================
   PAGE LOAD FADE-IN
   ========================================================== */
function initPageFade() {
  document.body.classList.add('loaded');
}

/* ==========================================================
   NOTES TOGGLE (lesson player)
   ========================================================== */
function initNotesToggle() {
  const toggle = document.querySelector('.notes-toggle');
  const body   = document.querySelector('.notes-body');
  if (!toggle || !body) return;

  toggle.addEventListener('click', () => {
    const isOpen = body.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
  });
}

/* ==========================================================
   INIT
   ========================================================== */
/* ==========================================================
   VIDEO EMBED — click-to-play YouTube (privacy-enhanced)
   ========================================================== */
function initVideoEmbed() {
  const players = document.querySelectorAll('[data-video-id]');
  players.forEach(container => {
    const videoId = container.dataset.videoId;
    if (!videoId) return;

    // Populate instructor credit from data-instructor attribute
    const instructor = container.dataset.instructor;
    if (instructor) {
      const textEl = container.querySelector('.video-placeholder__text');
      if (textEl) textEl.textContent = `Click to play · Free course by ${instructor}`;
    }

    container.addEventListener('click', () => {
      const overlay = container.querySelector('.video-overlay');
      if (overlay) overlay.classList.add('hidden');

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&color=white`;
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.setAttribute('aria-label', 'YouTube video player');
      container.appendChild(iframe);

      // Remove cursor after embed loaded
      container.style.cursor = 'default';
    }, { once: true });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initPageFade();
  initStickyNav();
  initHamburger();
  initBackToTop();
  initCountUp();
  initFilters();
  initViewToggle();
  render();
  initNotesToggle();
  initVideoEmbed();
});
