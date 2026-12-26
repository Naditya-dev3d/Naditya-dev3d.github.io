import type { LangMode } from '../store/usePortfolioStore'

export interface AboutPanelData {
  id: string
  index: string
  category: string
  title: string
  summary: string
  bullets: string[]
  footerTag: string
}

export interface TechStackGroup {
  category: string
  code: string
  description: string
  items: string[]
}

export interface FreelanceTier {
  id: string
  tier: string
  name: string
  subtitle: string
  minIDR?: number
  maxIDR?: number
  plus?: boolean
  priceIDR: string
  customPriceUSD?: string
  complexity: string
  timeline: string
  popular?: boolean
  features: string[]
}

export interface WorkflowStep {
  step: string
  title: string
  description: string
}

export interface ClientGuarantee {
  title: string
  description: string
}

export const CONTACT_LINKS = {
  whatsappUrl:
    'https://wa.me/6285861522495?text=Halo%20Naditya,%20saya%20tertarik%20mendiskusikan%20pembuatan%20website%20dari%20portofolio%203D%20Anda.',
  gmailUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=nadityamahardika089@gmail.com&su=Project%20Inquiry%20-%20Custom%20Website%20%2F%203D%20Spatial%20Web',
  githubUrl: 'https://github.com/Naditya-dev3d',
  email: 'nadityamahardika089@gmail.com',
  whatsappDisplay: '+62 858-6152-2495',
  location: 'Bali, Indonesia (WITA / GMT+8)',
} as const

export const ABOUT_PANELS_ID: AboutPanelData[] = [
  {
    id: 'about-profile',
    index: '01',
    category: 'PROFIL & FILOSOFI',
    title: 'Naditya Mahardika',
    summary:
      'Full-Stack & 3D Web Developer berbasis di Bali, Indonesia. Merancang antarmuka web presisi yang memadukan estetika arsitektural modern, performa mulus 60 FPS, serta struktur bisnis yang terukur untuk mengubah pengunjung menjadi klien nyata.',
    bullets: [
      '100% custom-built dari nol — tanpa ketergantungan template generik atau page-builder lambat',
      'Fokus tinggi pada keterbacaan tipografi, kecepatan muat, responsivitas mobile & konversi klien',
      'Melayani klien lokal Indonesia maupun kolaborasi remote internasional (zona WITA / GMT+8)',
    ],
    footerTag: 'NADITYA-DEV3D // BALI',
  },
  {
    id: 'about-expertise',
    index: '02',
    category: 'KEAHLIAN UTAMA',
    title: 'Full-Stack, 3D & Spatial',
    summary:
      'Menjembatani rekayasa perangkat lunak full-stack modern dengan grafis WebGL real-time untuk membangun produk digital yang cepat, interaktif, skalabel, dan meninggalkan kesan visual yang kuat di desktop maupun perangkat mobile.',
    bullets: [
      'General Landing Page ultra-cepat, SEO-ready & konversi tinggi untuk klinik, UMKM & korporat',
      'Interactive 3D Website (Material PBR, Konfigurator Produk 3D, Scrollytelling & Shader Kustom)',
      'Living Spatial Web (Tur ruang 3D, pameran digital 360°, aplikasi full-stack & playable web games)',
    ],
    footerTag: '60 FPS // PBR WEBGL',
  },
  {
    id: 'about-ai-workflow',
    index: '03',
    category: 'AI-ACCELERATED ENGINEERING',
    title: 'AI-Integrated Workflow',
    summary:
      'Perangkat pemrograman AI mutakhir diintegrasikan langsung ke dalam siklus rekayasa — mempercepat riset arsitektur, prototipe 3D, hingga pengujian otomatis sehingga klien memperoleh hasil jauh lebih cepat dengan standar kode produksi yang tetap ketat.',
    bullets: [
      'Iterasi desain-ke-staging jauh lebih singkat dengan tautan live preview yang dapat diuji langsung',
      'Audit otomatis edge-case, performa GPU & arsitektur TypeScript ketat agar kode bersih dan mudah dirawat',
      '100% layanan tetap kustom sesuai kebutuhan bisnis + penyerahan penuh hak milik source code',
    ],
    footerTag: 'RAPID // CLEAN CODE',
  },
]

export const ABOUT_PANELS_EN: AboutPanelData[] = [
  {
    id: 'about-profile',
    index: '01',
    category: 'PROFILE & PHILOSOPHY',
    title: 'Naditya Mahardika',
    summary:
      'Full-Stack & 3D Web Developer based in Bali, Indonesia. Crafting precision web interfaces that unite modern architectural aesthetics, smooth 60 FPS performance, and measurable business structure to turn visitors into real clients.',
    bullets: [
      '100% custom-built from scratch — zero generic templates or bloated page builders',
      'Relentless focus on typographic clarity, fast load times, mobile responsiveness & client conversion',
      'Available for both Indonesian local businesses and remote international teams (WITA / GMT+8)',
    ],
    footerTag: 'NADITYA-DEV3D // BALI',
  },
  {
    id: 'about-expertise',
    index: '02',
    category: 'CORE EXPERTISE',
    title: 'Full-Stack, 3D & Spatial',
    summary:
      'Bridging modern full-stack software engineering with real-time WebGL graphics to deliver fast, interactive, scalable digital products that leave a lasting visual impression across both desktop and mobile devices.',
    bullets: [
      'Ultra-fast, SEO-ready General Landing Pages engineered for clinics, SMBs & corporate brands',
      'Interactive 3D Websites (PBR Materials, 3D Product Configurators, Scrollytelling & Custom Shaders)',
      'Living Spatial Web (3D architectural tours, 360° digital exhibitions, full-stack apps & playable web games)',
    ],
    footerTag: '60 FPS // PBR WEBGL',
  },
  {
    id: 'about-ai-workflow',
    index: '03',
    category: 'AI-ACCELERATED ENGINEERING',
    title: 'AI-Integrated Workflow',
    summary:
      'Modern AI coding tools are embedded directly into every stage of engineering — accelerating architecture research, 3D prototyping, and automated QA so clients receive production-grade results faster without compromising code quality.',
    bullets: [
      'Faster design-to-staging iterations with live preview links you can test directly on desktop & mobile',
      'Automated edge-case checks, GPU profiling & strict TypeScript architecture for long-term maintainability',
      '100% bespoke delivery tailored to your brand + full source code ownership handover',
    ],
    footerTag: 'RAPID // CLEAN CODE',
  },
]

export const TECH_STACK_GROUPS_ID: TechStackGroup[] = [
  {
    category: 'Frontend Architecture',
    code: 'SYS-FE',
    description:
      'Membangun antarmuka web modern yang sangat responsif, modular, dan mudah dikembangkan dengan arsitektur komponen bertipe kuat (strict TypeScript) serta manajemen state presisi.',
    items: [
      'React 19 & TypeScript — fondasi UI deklaratif bebas bug runtime',
      'Vite & Tailwind CSS — build kilat dengan sistem desain presisi',
      'Framer Motion — transisi HUD & mikro-interaksi sinematik 60 FPS',
      'Zustand — manajemen state spasial ringan tanpa re-render berlebih',
    ],
  },
  {
    category: '3D, WebGL & Shaders',
    code: 'SYS-3D',
    description:
      'Merekayasa pengalaman 3D real-time langsung di browser menggunakan pencahayaan PBR fisik, koreografi kamera spline halus, dan optimasi GPU agar tetap ringan di desktop maupun ponsel.',
    items: [
      'Three.js & React Three Fiber — mesin render WebGL real-time 60 FPS',
      'Drei & Postprocessing — lingkungan studio HDR, Bloom & Vignette',
      'Custom GLSL Shaders — efek permukaan organik, Fresnel & kinetik',
      'PBR Lighting & DPR Scaling — tampilan tajam namun hemat baterai',
    ],
  },
  {
    category: 'Backend & Deployment',
    code: 'SYS-BE',
    description:
      'Menghubungkan frontend interaktif dengan API yang aman, database modern, serta alur CI/CD otomatis sehingga website selalu stabil, cepat diakses global, dan siap melayani trafik tinggi.',
    items: [
      'Node.js & REST APIs — layanan backend terstruktur & respons cepat',
      'Modern SQL / NoSQL — pengelolaan data, autentikasi & dasbor klien',
      'GitHub Actions CI/CD — pengujian & publikasi otomatis tanpa downtime',
      'Vercel & GitHub Pages — distribusi CDN global dengan HTTPS penuh',
    ],
  },
  {
    category: 'AI Engineering Workflow',
    code: 'SYS-AI',
    description:
      'Memanfaatkan ekosistem rekayasa berbantuan AI untuk mempercepat eksplorasi visual, penyempurnaan struktur kode, serta verifikasi kualitas sebelum serah terima kepada klien.',
    items: [
      'AI-Accelerated Prototyping — validasi konsep & staging lebih cepat',
      'Automated QA & Debugging — deteksi dini anomali tata letak & logika',
      'Clean Code Refactoring — struktur file modular & terdokumentasi',
      'Performance Profiling — optimasi bundle, frame-rate & Core Web Vitals',
    ],
  },
]

export const TECH_STACK_GROUPS_EN: TechStackGroup[] = [
  {
    category: 'Frontend Architecture',
    code: 'SYS-FE',
    description:
      'Engineering ultra-responsive, modular web interfaces built on strict TypeScript component architecture and precision state management for effortless long-term scaling.',
    items: [
      'React 19 & TypeScript — declarative UI foundation free of runtime bugs',
      'Vite & Tailwind CSS — instant builds with architectural design precision',
      'Framer Motion — cinematic 60 FPS HUD transitions & micro-interactions',
      'Zustand — lightweight spatial state without unnecessary re-renders',
    ],
  },
  {
    category: '3D, WebGL & Shaders',
    code: 'SYS-3D',
    description:
      'Crafting real-time 3D experiences directly in the browser with physically based PBR lighting, damped spline camera choreography, and strict GPU budgeting across desktop and mobile.',
    items: [
      'Three.js & React Three Fiber — real-time 60 FPS WebGL rendering engine',
      'Drei & Postprocessing — HDR studio environments, Bloom & Vignette',
      'Custom GLSL Shaders — organic morphing cores, Fresnel & kinetic FX',
      'PBR Lighting & DPR Scaling — razor-sharp visuals with low battery draw',
    ],
  },
  {
    category: 'Backend & Deployment',
    code: 'SYS-BE',
    description:
      'Connecting interactive frontends to secure APIs, modern databases, and automated CI/CD pipelines so your platform stays fast, globally available, and production-resilient.',
    items: [
      'Node.js & REST APIs — structured backend services with fast responses',
      'Modern SQL / NoSQL — scalable data modeling, auth & client dashboards',
      'GitHub Actions CI/CD — automated testing & zero-downtime publishing',
      'Vercel & GitHub Pages — global edge CDN delivery with full HTTPS',
    ],
  },
  {
    category: 'AI Engineering Workflow',
    code: 'SYS-AI',
    description:
      'Leveraging AI-assisted engineering workflows to accelerate visual exploration, architectural refinement, and thorough quality verification prior to final client handover.',
    items: [
      'AI-Accelerated Prototyping — faster concept validation & live staging',
      'Automated QA & Debugging — early detection of layout & logic edge cases',
      'Clean Code Refactoring — modular, readable & well-documented codebases',
      'Performance Profiling — bundle optimization, FPS & Core Web Vitals',
    ],
  },
]

export const FREELANCE_TIERS_ID: FreelanceTier[] = [
  {
    id: 'tier-landing',
    tier: 'TIER 01',
    name: 'General Landing Page',
    subtitle: 'UMKM, Klinik, Jasa Profesional & Product Launch',
    minIDR: 1_500_000,
    maxIDR: 3_000_000,
    priceIDR: 'Rp 1.500.000 – Rp 3.000.000',
    complexity: 'Intermediate',
    timeline: '3–5 Hari',
    features: [
      'Desain 1 halaman kustom, bersih, responsif & ultra-cepat',
      'Optimasi SEO, Open Graph & struktur konversi tinggi',
      'Integrasi lead langsung ke WhatsApp & Gmail',
      'Animasi transisi halus + 2x revisi minor',
    ],
  },
  {
    id: 'tier-interactive-3d',
    tier: 'TIER 02',
    name: 'Interactive 3D Website',
    subtitle: 'Fintech, Corporate Luxury & 3D Product Scrollytelling',
    minIDR: 4_000_000,
    maxIDR: 8_000_000,
    priceIDR: 'Rp 4.000.000 – Rp 8.000.000',
    complexity: 'Advanced (WebGL)',
    timeline: '1–2 Minggu',
    popular: true,
    features: [
      'Tersedia untuk 3D Landing Page maupun Website Multi-Halaman',
      '3D Hero Centerpiece / Metallic Card / Scrollytelling Produk PBR',
      'Optimasi GPU 60 FPS (DPR cap) & adaptasi mobile responsif',
      'Branding eksklusif + 3x revisi minor',
    ],
  },
  {
    id: 'tier-spatial-fullstack',
    tier: 'TIER 03',
    name: 'Spatial 3D Web / Full-Stack App',
    subtitle: 'Tur Properti 3D, Pameran Digital & Aplikasi Web Kompleks',
    minIDR: 8_000_000,
    maxIDR: 15_000_000,
    plus: true,
    priceIDR: 'Rp 8.000.000 – Rp 15.000.000+',
    complexity: 'Expert',
    timeline: '2–4 Minggu',
    features: [
      'Navigasi ruang spasial 3D (Spline Camera, Portal, 360° Gallery)',
      'Atau aplikasi Full-Stack (Dashboard, API, Auth & Database)',
      'Sistem state Zustand, optimasi shader & arsitektur skalabel',
      'Deployment siap produksi + 3x revisi minor',
    ],
  },
  {
    id: 'tier-custom',
    tier: 'TIER 04',
    name: 'Custom / Agency Sub-Contract',
    subtitle: 'White-Label 3D Frontend & Proyek Khusus',
    priceIDR: 'Custom Fixed Quote',
    customPriceUSD: 'Custom Fixed Quote',
    complexity: 'Tailored',
    timeline: 'Fleksibel',
    features: [
      'Kolaborasi white-label untuk agensi digital & studio desain',
      'Prototipe interaktif, playable web games, atau simulasi khusus',
      'Komunikasi milestone transparan & serah terima TypeScript rapi',
    ],
  },
]

export const FREELANCE_TIERS_EN: FreelanceTier[] = [
  {
    id: 'tier-landing',
    tier: 'TIER 01',
    name: 'General Landing Page',
    subtitle: 'SMBs, Clinics, Professional Services & Product Launches',
    minIDR: 1_500_000,
    maxIDR: 3_000_000,
    priceIDR: 'Rp 1.500.000 – Rp 3.000.000',
    complexity: 'Intermediate',
    timeline: '3–5 Days',
    features: [
      'Custom single-page design — crisp, responsive & ultra-fast',
      'SEO optimization, Open Graph & high-conversion section structure',
      'Direct lead capture wired to WhatsApp & Gmail',
      'Smooth motion transitions + 2 minor revisions included',
    ],
  },
  {
    id: 'tier-interactive-3d',
    tier: 'TIER 02',
    name: 'Interactive 3D Website',
    subtitle: 'Fintech, Corporate Luxury & 3D Product Scrollytelling',
    minIDR: 4_000_000,
    maxIDR: 8_000_000,
    priceIDR: 'Rp 4.000.000 – Rp 8.000.000',
    complexity: 'Advanced (WebGL)',
    timeline: '1–2 Weeks',
    popular: true,
    features: [
      'Available as a 3D Landing Page or full Multi-Page Website',
      '3D Hero Centerpiece / Metallic Card / PBR Product Scrollytelling',
      '60 FPS GPU optimization (DPR cap) & responsive mobile adaptation',
      'Exclusive brand art direction + 3 minor revisions included',
    ],
  },
  {
    id: 'tier-spatial-fullstack',
    tier: 'TIER 03',
    name: 'Spatial 3D Web / Full-Stack App',
    subtitle: '3D Property Tours, Digital Exhibitions & Complex Web Apps',
    minIDR: 8_000_000,
    maxIDR: 15_000_000,
    plus: true,
    priceIDR: 'Rp 8.000.000 – Rp 15.000.000+',
    complexity: 'Expert',
    timeline: '2–4 Weeks',
    features: [
      'Full 3D spatial navigation (Spline Camera, Portals, 360° Galleries)',
      'Or custom Full-Stack application (Dashboard, API, Auth & Database)',
      'Zustand state architecture, custom shaders & scalable codebase',
      'Production deployment + 3 minor revisions included',
    ],
  },
  {
    id: 'tier-custom',
    tier: 'TIER 04',
    name: 'Custom / Agency Sub-Contract',
    subtitle: 'White-Label 3D Frontend & Bespoke Interactive Builds',
    priceIDR: 'Custom Fixed Quote',
    customPriceUSD: 'Custom Fixed Quote',
    complexity: 'Tailored',
    timeline: 'Flexible',
    features: [
      'White-label partnership for digital agencies & design studios',
      'Interactive prototypes, playable web games, or custom simulations',
      'Transparent milestone cadence & clean TypeScript handover',
    ],
  },
]

export const WORKFLOW_STEPS_ID: WorkflowStep[] = [
  {
    step: '01',
    title: 'Diskusi & Penawaran Pasti',
    description:
      'Diskusikan tujuan bisnis, referensi visual, dan fitur yang dibutuhkan. Anda akan menerima rincian ruang lingkup kerja, estimasi waktu, dan harga tetap tanpa biaya tersembunyi.',
  },
  {
    step: '02',
    title: 'Desain & Pengembangan',
    description:
      'Pengerjaan dimulai setelah konfirmasi DP 50% (atau skema 30/40/30 untuk aplikasi besar) dan pengiriman materi. Anda akan menerima pembaruan progres secara berkala.',
  },
  {
    step: '03',
    title: 'Pratinjau Langsung & Revisi',
    description:
      'Uji coba website secara langsung melalui live preview di perangkat desktop maupun mobile, lalu ajukan hingga 3 kali revisi minor hingga setiap detail sesuai ekspektasi.',
  },
  {
    step: '04',
    title: 'Peluncuran & Serah Terima Penuh',
    description:
      'Setelah pelunasan 50%, website langsung dipublikasikan ke domain Anda disertai penyerahan 100% full source code (GitHub atau ZIP) dan panduan penggunaan singkat.',
  },
]

export const WORKFLOW_STEPS_EN: WorkflowStep[] = [
  {
    step: '01',
    title: 'Discovery & Fixed Proposal',
    description:
      'Share your business goals, visual references, and required features. You receive a clear scope breakdown, timeline estimate, and fixed quote with zero hidden fees.',
  },
  {
    step: '02',
    title: 'Design & Development',
    description:
      'Production begins upon 50% deposit confirmation (or 30/40/30 milestone split for large apps) and asset delivery, with regular progress updates along the way.',
  },
  {
    step: '03',
    title: 'Live Preview & Revisions',
    description:
      'Test the live staging website directly on both desktop and mobile devices, and request up to 3 minor revisions until every detail matches your expectations.',
  },
  {
    step: '04',
    title: 'Launch & Full Handover',
    description:
      'Upon final 50% settlement, your website is deployed live to your domain with 100% full source code ownership (GitHub or ZIP) plus a concise usage guide.',
  },
]

export const CLIENT_GUARANTEES_ID: ClientGuarantee[] = [
  {
    title: '100% Kepemilikan Kode Sumber',
    description:
      'Tanpa jebakan biaya builder bulanan. Full source code diserahkan penuh via GitHub atau ZIP.',
  },
  {
    title: 'Garansi Teknis Bebas Bug 30 Hari',
    description:
      'Perbaikan bug, tata letak, dan performa gratis selama 30 hari pasca-peluncuran.',
  },
  {
    title: 'Maintenance Opsional',
    description:
      'Mulai dari Rp 300.000/bln (~$19/mo) untuk pembaruan konten, backup, dan monitoring.',
  },
]

export const CLIENT_GUARANTEES_EN: ClientGuarantee[] = [
  {
    title: '100% Source Code Ownership',
    description:
      'No monthly page-builder lock-in. Complete source code is handed over in full via GitHub or ZIP.',
  },
  {
    title: '30-Day Bug-Free Technical Warranty',
    description:
      'Complimentary fixes for any bugs, layout issues, or performance regressions for 30 days post-launch.',
  },
  {
    title: 'Optional Ongoing Maintenance',
    description:
      'Starting from $19/mo (Rp 300k/mo) for content updates, backups, and uptime monitoring.',
  },
]

// Bilingual getter helpers driven by the global EN/ID toggle
export const getAboutPanels = (lang: LangMode): AboutPanelData[] =>
  lang === 'id' ? ABOUT_PANELS_ID : ABOUT_PANELS_EN

export const getTechStackGroups = (lang: LangMode): TechStackGroup[] =>
  lang === 'id' ? TECH_STACK_GROUPS_ID : TECH_STACK_GROUPS_EN

export const getFreelanceTiers = (lang: LangMode): FreelanceTier[] =>
  lang === 'id' ? FREELANCE_TIERS_ID : FREELANCE_TIERS_EN

export const getWorkflowSteps = (lang: LangMode): WorkflowStep[] =>
  lang === 'id' ? WORKFLOW_STEPS_ID : WORKFLOW_STEPS_EN

export const getClientGuarantees = (lang: LangMode): ClientGuarantee[] =>
  lang === 'id' ? CLIENT_GUARANTEES_ID : CLIENT_GUARANTEES_EN

// Default exports preserved for backwards compatibility
export const ABOUT_PANELS = ABOUT_PANELS_EN
export const TECH_STACK_GROUPS = TECH_STACK_GROUPS_EN
export const FREELANCE_TIERS = FREELANCE_TIERS_EN
export const WORKFLOW_STEPS = WORKFLOW_STEPS_EN
export const CLIENT_GUARANTEES = CLIENT_GUARANTEES_EN
