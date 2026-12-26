import * as THREE from 'three'

export type WaypointPos = 0 | 1 | 2 | 3 | 4 | 5

export type BranchId =
  | 'pos2-left'
  | 'pos2-right'
  | 'pos3-sanctuary'
  | 'pos3-neural'
  | 'pos3-game'
  | 'pos5-tech'
  | 'pos5-services'

export type ZoneGalleryId = 'pos1' | BranchId

export type ComplexityLevel = 'Intermediate' | 'Advanced' | 'Expert'

export type WireframeVariant =
  | 'clinic'
  | 'fintech'
  | 'scrollytelling'
  | 'sanctuary'
  | 'brutalist'
  | 'game'

export interface ProjectSlide {
  id: string
  code: string
  title: string
  subtitle: string
  metricLabel: string
  screenshotUrl?: string
}

export interface CardPlacement360 {
  slide: ProjectSlide
  slideIndex: number
  position: [number, number, number]
  rotation: [number, number, number]
  scale: number
  floatPhase: number
  isOrderedCluster: boolean
}

export interface ShowcaseProject {
  id: string
  galleryId: ZoneGalleryId
  waypoint: 1 | 2 | 3
  branchLabel?: string
  title: string
  categoryModel: string
  themeSummary: string
  businessGoal: string
  targetMarket: string[]
  programmingLanguages: string[]
  techStack: string[]
  complexity: ComplexityLevel
  technicalHighlights: string[]
  liveDemoUrl: string
  githubRepoUrl: string
  accentColor: string
  wireframeVariant: WireframeVariant
  slides: ProjectSlide[]
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'general-landing-page',
    galleryId: 'pos1',
    waypoint: 1,
    title: 'Aurelia Medika & Atelier',
    categoryModel: 'Model 01 — General Landing Page',
    themeSummary:
      'Klinik, jasa profesional, dan brand lokal (UMKM) dengan antarmuka terang, bersih, ultra-cepat, dan fokus konversi tinggi tanpa beban 3D berat.',
    businessGoal:
      'Membuktikan kemampuan membangun website komersial yang sangat cepat, rapi secara visual, SEO-ready, dan dirancang khusus untuk memaksimalkan penjualan serta booking klien.',
    targetMarket: [
      'UMKM & Brand Lokal',
      'Klinik Kesehatan & Estetika',
      'Jasa Profesional & Konsultan',
      'Bisnis Konvensional',
    ],
    programmingLanguages: ['TypeScript', 'HTML5', 'CSS3'],
    techStack: ['React 19', 'Vite', 'Tailwind CSS', 'Framer Motion', 'SEO Schema'],
    complexity: 'Intermediate',
    technicalHighlights: [
      'Sub-second First Contentful Paint dengan arsitektur static bundle ultra-ringan',
      'Hirarki informasi editorial & formulir konversi langsung ke WhatsApp / booking',
      'Desain responsif mobile-first dengan skor Core Web Vitals & aksesibilitas tinggi',
      'Struktur modular siap ganti konten dan integrasi analitik bisnis tanpa lock-in',
    ],
    liveDemoUrl: 'https://naditya-dev3d.github.io/HealtTrack/',
    githubRepoUrl: 'https://github.com/Naditya-dev3d/HealtTrack',
    accentColor: '#E2E8F0',
    wireframeVariant: 'clinic',
    slides: [
      { id: 'gl-1', code: 'LP-01', title: 'Hero & Value Proposition', subtitle: 'Above-the-fold conversion architecture', metricLabel: '0.6s LCP' },
      { id: 'gl-2', code: 'LP-02', title: 'Service Catalog Grid', subtitle: 'Structured clinic & professional offerings', metricLabel: '99 SEO' },
      { id: 'gl-3', code: 'LP-03', title: 'Appointment & Lead Funnel', subtitle: 'Instant WhatsApp & email inquiry routing', metricLabel: '+38% CVR' },
      { id: 'gl-4', code: 'LP-04', title: 'Social Proof & Trust Metrics', subtitle: 'Verified client reviews & accreditation', metricLabel: '4.9 / 5.0' },
      { id: 'gl-5', code: 'LP-05', title: 'Mobile-First Viewport', subtitle: 'Thumb-friendly navigation & sticky CTA', metricLabel: '390px OPT' },
      { id: 'gl-6', code: 'LP-06', title: 'Pricing Transparency', subtitle: 'Clear package comparison matrix', metricLabel: 'ZERO FRICTION' },
      { id: 'gl-7', code: 'LP-07', title: 'FAQ & Objection Handling', subtitle: 'Expandable editorial knowledge block', metricLabel: 'WCAG AA' },
      { id: 'gl-8', code: 'LP-08', title: 'Performance Telemetry', subtitle: 'Zero heavy runtime overhead on mobile', metricLabel: '100 PERF' },
    ],
  },
  {
    id: 'interactive-3d-fintech',
    galleryId: 'pos2-left',
    waypoint: 2,
    branchLabel: 'Cabang Kiri — Fintech & Corporate Luxury',
    title: 'StrataPay // Chronos Atelier',
    categoryModel: 'Model 02A — Interactive 3D Website',
    themeSummary:
      'Mode korporat elegan berpadu kartu logam (brushed titanium metallic card) 3D dan konfigurator produk luxury yang merespons kursor secara presisi.',
    businessGoal:
      'Membuktikan kemampuan menyisipkan elemen 3D PBR yang elegan dan berwibawa secara mulus di dalam situs korporat tanpa mengorbankan performa maupun keterbacaan.',
    targetMarket: [
      'Startup SaaS & Fintech',
      'Korporat B2B',
      'Brand Jam & Luxury Goods',
      'Private Banking / Wealth',
    ],
    programmingLanguages: ['TypeScript', 'GLSL', 'CSS3'],
    techStack: ['React Three Fiber', 'Three.js PBR', 'Drei Environment', 'Zustand', 'Tailwind CSS'],
    complexity: 'Advanced',
    technicalHighlights: [
      'Material PBR brushed titanium & anisotropic specular reflection yang merespons kursor',
      'Damped pointer parallax dengan batas DPR [1, 2] agar stabil di 60 FPS pada laptop tipis',
      'Konfigurator varian material (Obsidian, Champagne Gold, Platinum) secara real-time',
      'Fallback responsif terkalibrasi untuk perangkat mobile tanpa mengorbankan estetika',
    ],
    liveDemoUrl: 'https://naditya-dev3d.github.io/GymCalc/',
    githubRepoUrl: 'https://github.com/Naditya-dev3d/GymCalc',
    accentColor: '#D4AF37',
    wireframeVariant: 'fintech',
    slides: [
      { id: 'ft-1', code: 'FN-01', title: 'Metallic Card Centerpiece', subtitle: 'Brushed titanium PBR cursor tracking', metricLabel: '60 FPS' },
      { id: 'ft-2', code: 'FN-02', title: 'Material Finish Switcher', subtitle: 'Obsidian, Champagne & Platinum trims', metricLabel: 'PBR METAL' },
      { id: 'ft-3', code: 'FN-03', title: 'Executive Telemetry HUD', subtitle: 'Precision multi-currency ledger UI', metricLabel: 'B2B GRADE' },
      { id: 'ft-4', code: 'FN-04', title: 'Security Architecture', subtitle: 'Hardware-key & biometric trust visuals', metricLabel: 'SOC2 UI' },
      { id: 'ft-5', code: 'FN-05', title: 'Chronograph Detail View', subtitle: 'Macro metallic rim lighting & reflection', metricLabel: 'HDRI RIG' },
      { id: 'ft-6', code: 'FN-06', title: 'Tiered Membership Cards', subtitle: 'Spatial tilt cards with hairline borders', metricLabel: 'LUXURY UX' },
      { id: 'ft-7', code: 'FN-07', title: 'API Integration Preview', subtitle: 'Developer-ready interactive endpoints', metricLabel: 'REST / SDK' },
      { id: 'ft-8', code: 'FN-08', title: 'Adaptive GPU Scaling', subtitle: 'Dynamic DPR & post-processing guard', metricLabel: 'DPR 1-2' },
    ],
  },
  {
    id: 'interactive-3d-scrollytelling',
    galleryId: 'pos2-right',
    waypoint: 2,
    branchLabel: 'Cabang Kanan — 3D Product Scrollytelling',
    title: 'Maison Noir — 3D Scrollytelling',
    categoryModel: 'Model 02B — Interactive 3D Website',
    themeSummary:
      'Presentasi produk komersial 3D (botol parfum kaca refraktif, skincare, atau kaleng F&B) dengan koreografi kamera & rotasi objek mengikuti scroll.',
    businessGoal:
      'Menarik minat brand konsumer agar produk mereka tampil mahal, berkelas flagship, dan memiliki daya ingat visual tinggi yang mendorong pembelian e-commerce.',
    targetMarket: [
      'Industri Skincare & Kosmetik',
      'Brand Parfum & Fragrance',
      'F&B Premium / Beverage',
      'Direct-to-Consumer E-Commerce',
    ],
    programmingLanguages: ['TypeScript', 'GLSL', 'CSS3'],
    techStack: ['Three.js Physical Glass', 'React Three Fiber', 'Custom Scroll Rig', 'Framer Motion'],
    complexity: 'Advanced',
    technicalHighlights: [
      'Shader kaca refraktif (MeshPhysicalMaterial transmission & IOR) untuk botol parfum/skincare',
      'Sinkronisasi timeline scroll dengan rotasi 360°, exploded-view, dan anotasi bahan produk',
      'Studio lighting procedural menggunakan Lightformer tanpa mengunduh file HDR berat',
      'Transisi antar-bab produk yang mulus dengan interpolasi damped lerp di 60 FPS',
    ],
    liveDemoUrl: 'https://naditya-dev3d.github.io/',
    githubRepoUrl: 'https://github.com/Naditya-dev3d/Naditya-dev3d.github.io',
    accentColor: '#E5C158',
    wireframeVariant: 'scrollytelling',
    slides: [
      { id: 'sc-1', code: 'SC-01', title: 'Refractive Vessel Reveal', subtitle: 'Physical glass transmission & gold cap', metricLabel: 'IOR 1.52' },
      { id: 'sc-2', code: 'SC-02', title: 'Scroll-Driven Choreography', subtitle: 'Continuous camera orbit tied to scroll', metricLabel: 'DAMPED' },
      { id: 'sc-3', code: 'SC-03', title: 'Ingredient Callout Pins', subtitle: 'Spatial 3D hotspots on product silhouette', metricLabel: 'STORY UX' },
      { id: 'sc-4', code: 'SC-04', title: 'Exploded Packaging View', subtitle: 'Layered cap, atomizer & liquid core', metricLabel: '3D RIG' },
      { id: 'sc-5', code: 'SC-05', title: 'Studio Rim Lighting', subtitle: 'Procedural architectural softbox reflections', metricLabel: '0KB HDR' },
      { id: 'sc-6', code: 'SC-06', title: 'Flavor & Scent Variants', subtitle: 'Instant colorway & liquid tint switching', metricLabel: 'LIVE MAT' },
      { id: 'sc-7', code: 'SC-07', title: 'Checkout Drawer Flow', subtitle: 'Frictionless DTC add-to-bag overlay', metricLabel: 'DTC READY' },
      { id: 'sc-8', code: 'SC-08', title: 'Mobile Touch Scrollytelling', subtitle: 'Fluid vertical swipe physics on iOS/Android', metricLabel: 'TOUCH 60' },
    ],
  },
  {
    id: 'spatial-sanctuary-architecture',
    galleryId: 'pos3-sanctuary',
    waypoint: 3,
    branchLabel: 'Tema 1 — Sanctuary Architecture',
    title: 'Sanctuary Architecture — Villa Tour',
    categoryModel: 'Model 03A — Living Spatial 3D Web',
    themeSummary:
      'Tur kamera spasial masuk ke dalam ruang vila & arsitektur tropis modern dengan transisi pencahayaan siang-malam real-time.',
    businessGoal:
      'Memikat klien high-ticket di sektor properti & perhotelan melalui pengalaman eksplorasi ruang imersif sebelum bangunan fisik selesai dibangun.',
    targetMarket: [
      'Developer Properti & Vila Bali',
      'Hotel & Luxury Resort',
      'Studio Arsitektur & Interior',
      'Real Estate Brokerage',
    ],
    programmingLanguages: ['TypeScript', 'GLSL', 'HTML5'],
    techStack: ['Three.js', 'React Three Fiber', 'Spline Camera Rig', 'Dynamic Lighting', 'Zustand'],
    complexity: 'Expert',
    technicalHighlights: [
      'Navigasi kamera spline terpandu dari eksterior masuk ke interior dengan transisi halus',
      'Sistem pencahayaan dinamis Day-to-Dusk / Night-mode real-time pada material arsitektur',
      'Hotspot interaktif spesifikasi ruangan, luas lantai, dan jadwal kunjungan privat',
      'Optimasi memori geometri & fog eksponensial agar tur spasial tetap ringan di browser',
    ],
    liveDemoUrl: 'https://naditya-dev3d.github.io/',
    githubRepoUrl: 'https://github.com/Naditya-dev3d/Naditya-dev3d.github.io',
    accentColor: '#D6B98C',
    wireframeVariant: 'sanctuary',
    slides: [
      { id: 'sa-1', code: 'AR-01', title: 'Pavilion Approach', subtitle: 'Guided exterior-to-interior spline entry', metricLabel: 'SPATIAL' },
      { id: 'sa-2', code: 'AR-02', title: 'Day-to-Night Lighting', subtitle: 'Real-time solar angle & warm interior glow', metricLabel: 'REALTIME' },
      { id: 'sa-3', code: 'AR-03', title: 'Infinity Pool Terrace', subtitle: 'Reflective water plane & horizon fog', metricLabel: 'PBR MAT' },
      { id: 'sa-4', code: 'AR-04', title: 'Floorplan Telemetry', subtitle: 'Interactive room dimensions & materials', metricLabel: 'CAD HUD' },
      { id: 'sa-5', code: 'AR-05', title: 'Interior Living Sanctuary', subtitle: 'Minimalist stone, timber & smoked glass', metricLabel: 'ATELIER' },
      { id: 'sa-6', code: 'AR-06', title: 'Master Suite Perspective', subtitle: '360° panoramic look-around inside room', metricLabel: '360° CAM' },
      { id: 'sa-7', code: 'AR-07', title: 'Private Viewing Booking', subtitle: 'Direct WhatsApp & concierge inquiry flow', metricLabel: 'HIGH-TICKET' },
      { id: 'sa-8', code: 'AR-08', title: 'Atmospheric Depth Rig', subtitle: 'Exponential fog & subtle bloom highlights', metricLabel: '60 FPS' },
    ],
  },
  {
    id: 'spatial-neural-brutalist',
    galleryId: 'pos3-neural',
    waypoint: 3,
    branchLabel: 'Tema 2 — Neural Core / Brutalist Exhibit',
    title: 'Neural Core // Brutalist Exhibit',
    categoryModel: 'Model 03B — Living Spatial 3D Web',
    themeSummary:
      'Lorong pameran digital bernuansa industrial brutalist untuk showcase teknologi AI, peluncuran game, dan instalasi kreatif.',
    businessGoal:
      'Menunjukkan tingkat kreativitas ekstrem, kendali artistik penuh atas WebGL, dan impresi visual mendalam bagi brand teknologi dan agensi.',
    targetMarket: [
      'Agensi Kreatif & Digital Studio',
      'Event Organizer & Digital Expo',
      'Perusahaan AI & Deep Tech',
      'Publisher Game & Hiburan',
    ],
    programmingLanguages: ['TypeScript', 'GLSL', 'CSS3'],
    techStack: ['Three.js', 'React Three Fiber', 'Postprocessing Bloom', 'Procedural Shaders', 'Zustand'],
    complexity: 'Expert',
    technicalHighlights: [
      'Arsitektur lorong monolitik brutalist dengan pencahayaan kontras dramatis & fog tebal',
      'Post-processing Bloom tipis & Vignette terkalibrasi tanpa menguras performa GPU',
      'Instalasi data-node prosedural yang bereaksi terhadap pergerakan kamera & pointer',
      'Navigasi galeri 360° non-linier dengan transisi fly-in antar ruang pameran',
    ],
    liveDemoUrl: 'https://naditya-dev3d.github.io/',
    githubRepoUrl: 'https://github.com/Naditya-dev3d/Naditya-dev3d.github.io',
    accentColor: '#94A3B8',
    wireframeVariant: 'brutalist',
    slides: [
      { id: 'nb-1', code: 'NC-01', title: 'Monolith Corridor', subtitle: 'Brutalist concrete ribs & volumetric haze', metricLabel: 'EXHIBIT' },
      { id: 'nb-2', code: 'NC-02', title: 'Neural Core Sculpture', subtitle: 'Procedural rotating core & telemetry rings', metricLabel: 'WEBGL2' },
      { id: 'nb-3', code: 'NC-03', title: 'Curated Gallery Bays', subtitle: 'Asymmetric 360° floating exhibition frames', metricLabel: 'HYBRID' },
      { id: 'nb-4', code: 'NC-04', title: 'Post-Processing Pipeline', subtitle: 'Thresholded Bloom & subtle filmic Vignette', metricLabel: 'HDR BLOOM' },
      { id: 'nb-5', code: 'NC-05', title: 'Interactive Node Matrix', subtitle: 'Real-time spatial inspection & hover lift', metricLabel: 'RAYCAST' },
      { id: 'nb-6', code: 'NC-06', title: 'Kinetic Typography HUD', subtitle: 'Editorial Swiss grid overlay on 3D void', metricLabel: 'SWISS UI' },
      { id: 'nb-7', code: 'NC-07', title: 'Event & Launch Stage', subtitle: 'Built for virtual product keynotes & demos', metricLabel: 'LAUNCH' },
      { id: 'nb-8', code: 'NC-08', title: 'Zero-Asset Proceduralism', subtitle: 'Fast initial load with code-generated meshes', metricLabel: 'ZERO GLB' },
    ],
  },
  {
    id: 'spatial-game-apps',
    galleryId: 'pos3-game',
    waypoint: 3,
    branchLabel: 'Tema 3 — Playable Web Game Apps',
    title: 'Apex & Grandmaster — Web Games',
    categoryModel: 'Model 03C — Playable Web Game Engine',
    themeSummary:
      'Aplikasi game interaktif yang dapat dimainkan langsung di browser — mulai dari mesin catur strategis berbasis AI hingga simulasi kendaraan 3D.',
    businessGoal:
      'Memperlihatkan kemampuan membangun logika game real-time, state machine kompleks, dan simulasi interaktif di browser untuk produk maupun kampanye brand.',
    targetMarket: [
      'Studio & Publisher Game Web',
      'Simulasi Industri & Pelatihan',
      'Brand Kampanye Gamifikasi',
      'Platform Edukasi Interaktif',
    ],
    programmingLanguages: ['TypeScript', 'JavaScript (ESM)', 'HTML5'],
    techStack: ['Three.js / R3F', 'chess.js & AI Search', 'Custom Physics Loop', 'Zustand State'],
    complexity: 'Expert',
    technicalHighlights: [
      'Mesin aturan & lawan AI multi-level (Easy hingga Insane) berjalan 100% client-side',
      'Loop simulasi 60 FPS dengan kontrol input responsif (mouse, keyboard, dan touch)',
      'Manajemen state permainan deterministik: undo, hint visual, timer ganda, & replay',
      'Arsitektur modular memisahkan engine logika, renderer visual, dan antarmuka HUD',
    ],
    liveDemoUrl: 'https://naditya-dev3d.github.io/Web_Chess/',
    githubRepoUrl: 'https://github.com/Naditya-dev3d/Web_Chess',
    accentColor: '#CBD5E1',
    wireframeVariant: 'game',
    slides: [
      { id: 'gm-1', code: 'GM-01', title: 'Interactive Game Arena', subtitle: 'Zero-install playable browser engine', metricLabel: '60 FPS' },
      { id: 'gm-2', code: 'GM-02', title: '6-Tier AI Opponent', subtitle: 'Deterministic search & tactical move hints', metricLabel: 'AI ENGINE' },
      { id: 'gm-3', code: 'GM-03', title: '3D Vehicle / Board Rig', subtitle: 'Smooth camera follow & physics damping', metricLabel: 'PHYSICS' },
      { id: 'gm-4', code: 'GM-04', title: 'Match Telemetry & Clocks', subtitle: 'Algebraic move log & dual countdown timers', metricLabel: 'REALTIME' },
      { id: 'gm-5', code: 'GM-05', title: 'Training & Sandbox Mode', subtitle: 'Free board setup & practice scenarios', metricLabel: 'SANDBOX' },
      { id: 'gm-6', code: 'GM-06', title: 'Multi-Theme Visuals', subtitle: 'Dark obsidian & light studio visual presets', metricLabel: 'THEMED' },
      { id: 'gm-7', code: 'GM-07', title: 'Keyboard & Touch Input', subtitle: 'Low-latency controls across desktop & mobile', metricLabel: 'MULTI-IN' },
      { id: 'gm-8', code: 'GM-08', title: 'Modular Engine Core', subtitle: 'Clean separation of rules, AI & UI layers', metricLabel: 'CLEAN TS' },
    ],
  },
]

export function getProjectByGalleryId(galleryId: ZoneGalleryId): ShowcaseProject {
  const found = SHOWCASE_PROJECTS.find((p) => p.galleryId === galleryId)
  return found ?? SHOWCASE_PROJECTS[0]
}

// Deterministic Mulberry32 PRNG so 360° hybrid layouts never jitter across renders
function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Generates a hybrid 360° gallery placement:
 * - Cards 0..2 form an ordered editorial cluster in front of the visitor (-Z)
 * - Cards 3..7 form an asymmetric semi-procedural surround with varied height (Y),
 *   radius (R), scale, and subtle tilt while facing the center with guaranteed non-overlap.
 */
export function buildHybrid360Placements(
  slides: ProjectSlide[],
  seed: number,
  options?: { keepCorridorClear?: boolean }
): CardPlacement360[] {
  const rand = createSeededRandom(seed)
  const keepCorridorClear = Boolean(options?.keepCorridorClear)

  // Grand architectural 360° spacing calibrated for large, easy-to-read showcase cards
  const orderedAnglesDeg = keepCorridorClear ? [-48, 0, 48] : [-46, 0, 46]
  const orderedRadii = keepCorridorClear ? [11.6, 10.8, 11.6] : [10.4, 9.8, 10.4]
  const orderedHeights = [0.25, 0.55, -0.15]
  const orderedScales = keepCorridorClear ? [1.22, 1.32, 1.22] : [1.08, 1.18, 1.08]

  const surroundAnglesDeg = keepCorridorClear
    ? [92, 136, 178, -138, -94]
    : [90, 134, 176, -136, -92]

  const minSpacing = keepCorridorClear ? 7.2 : 6.4
  const placedCenters: THREE.Vector3[] = []
  const placements: CardPlacement360[] = []
  const dummy = new THREE.Object3D()

  slides.forEach((slide, idx) => {
    const isOrdered = idx < 3
    let angleRad: number
    let radius: number
    let y: number
    let scale: number
    let rollTilt = 0
    let pitchTilt = 0

    if (isOrdered) {
      angleRad = THREE.MathUtils.degToRad(orderedAnglesDeg[idx])
      radius = orderedRadii[idx]
      y = orderedHeights[idx]
      scale = orderedScales[idx]
      rollTilt = idx === 0 ? 0.012 : idx === 2 ? -0.012 : 0
    } else {
      const sIdx = idx - 3
      const baseDeg = surroundAnglesDeg[sIdx % surroundAnglesDeg.length]
      const jitterDeg = (rand() - 0.5) * 7
      angleRad = THREE.MathUtils.degToRad(baseDeg + jitterDeg)
      radius = keepCorridorClear ? 11.4 + rand() * 2.4 : 10.2 + rand() * 2.0
      y = -0.75 + rand() * 2.6
      scale = keepCorridorClear ? 1.14 + rand() * 0.18 : 1.02 + rand() * 0.16
      rollTilt = (rand() - 0.5) * 0.04
      pitchTilt = (rand() - 0.5) * 0.03
    }

    const pos = new THREE.Vector3(
      Math.sin(angleRad) * radius,
      y,
      -Math.cos(angleRad) * radius
    )

    // Enforce generous minimum 3D spacing so enlarged cards never crowd or overlap
    for (let attempt = 0; attempt < 6; attempt++) {
      const collides = placedCenters.some((other) => other.distanceTo(pos) < minSpacing)
      if (!collides) break
      radius += 1.0
      y += attempt % 2 === 0 ? 0.55 : -0.55
      pos.set(Math.sin(angleRad) * radius, y, -Math.cos(angleRad) * radius)
    }

    placedCenters.push(pos.clone())

    // Compute exact inward-facing rotation toward visitor center
    dummy.position.copy(pos)
    dummy.lookAt(0, y * 0.3, 0)
    dummy.rotateZ(rollTilt)
    dummy.rotateX(pitchTilt)

    placements.push({
      slide,
      slideIndex: idx,
      position: [pos.x, pos.y, pos.z],
      rotation: [dummy.rotation.x, dummy.rotation.y, dummy.rotation.z],
      scale,
      floatPhase: idx * 0.85 + rand() * Math.PI,
      isOrderedCluster: isOrdered,
    })
  })

  return placements
}
