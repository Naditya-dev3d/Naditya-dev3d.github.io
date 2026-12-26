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

export const ABOUT_PANELS: AboutPanelData[] = [
  {
    id: 'about-profile',
    index: '01',
    category: 'PROFIL & FILOSOFI',
    title: 'Naditya Mahardika',
    summary:
      'Full-Stack & 3D Web Developer berbasis di Bali, Indonesia. Merancang antarmuka web presisi yang memadukan estetika arsitektural, performa 60 FPS, dan kejelasan bisnis.',
    bullets: [
      '100% custom-built dari nol — tanpa ketergantungan template generik',
      'Fokus pada keterbacaan tipografi, kecepatan muat, dan konversi klien',
      'Terbuka untuk klien lokal Indonesia maupun remote internasional (GMT+8)',
    ],
    footerTag: 'NADITYA-DEV3D // BALI',
  },
  {
    id: 'about-expertise',
    index: '02',
    category: 'KEAHLIAN UTAMA',
    title: 'Full-Stack, 3D & Spatial',
    summary:
      'Menjembatani rekayasa perangkat lunak modern dengan grafis WebGL interaktif untuk menghasilkan produk digital yang fungsional sekaligus tak terlupakan.',
    bullets: [
      'General Landing Page ultra-cepat & SEO-ready untuk UMKM hingga korporat',
      'Interactive 3D Website (PBR Materials, Product Configurator, Scrollytelling)',
      'Living Spatial Web (Tur kamera 3D, pameran digital, & playable web apps)',
    ],
    footerTag: '60 FPS // PBR WEBGL',
  },
  {
    id: 'about-ai-workflow',
    index: '03',
    category: 'AI-ACCELERATED ENGINEERING',
    title: 'AI-Integrated Workflow',
    summary:
      'Alat pemrograman AI modern ditanamkan langsung sebagai akselerator di seluruh alur kerja — mempercepat prototipe dan pengujian tanpa mengorbankan kualitas kode.',
    bullets: [
      'Iterasi desain-ke-staging jauh lebih cepat dengan pratinjau live berkala',
      'Verifikasi edge-case & arsitektur TypeScript ketat untuk kode mudah dirawat',
      'Seluruh layanan tetap 100% kustom & penuh kepemilikan kode sumber',
    ],
    footerTag: 'RAPID // CLEAN CODE',
  },
]

export const TECH_STACK_GROUPS: TechStackGroup[] = [
  {
    category: 'Frontend Architecture',
    code: 'SYS-FE',
    items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Zustand'],
  },
  {
    category: '3D, WebGL & Shaders',
    code: 'SYS-3D',
    items: ['Three.js', 'React Three Fiber', 'Drei', 'Postprocessing', 'PBR Lighting', 'Custom GLSL'],
  },
  {
    category: 'Backend & Deployment',
    code: 'SYS-BE',
    items: ['Node.js', 'REST APIs', 'Modern SQL/NoSQL', 'GitHub Actions', 'Vercel', 'GitHub Pages'],
  },
  {
    category: 'AI Engineering Workflow',
    code: 'SYS-AI',
    items: ['AI-Accelerated Prototyping', 'Automated QA', 'Code Refactoring', 'Performance Profiling'],
  },
]

export const FREELANCE_TIERS: FreelanceTier[] = [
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

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Diskusi & Penawaran Pasti',
    description:
      'Diskusikan tujuan bisnis, referensi visual, dan fitur yang dibutuhkan. Anda menerima rincian ruang lingkup, estimasi waktu, dan harga tetap tanpa biaya tersembunyi.',
  },
  {
    step: '02',
    title: 'Desain & Pengembangan',
    description:
      'Pengerjaan dimulai setelah konfirmasi DP 50% (atau skema 30/40/30 untuk aplikasi besar) dan pengiriman materi, dengan pembaruan progres berkala.',
  },
  {
    step: '03',
    title: 'Pratinjau Langsung & Revisi',
    description:
      'Uji coba website secara langsung melalui live preview di desktop maupun mobile, lalu ajukan hingga 3 kali revisi minor hingga setiap detail sesuai ekspektasi.',
  },
  {
    step: '04',
    title: 'Peluncuran & Serah Terima Penuh',
    description:
      'Setelah pelunasan 50%, website dipublikasikan ke domain Anda disertai penyerahan 100% full source code (GitHub atau ZIP) dan panduan singkat.',
  },
]

export const CLIENT_GUARANTEES = [
  {
    title: '100% Kepemilikan Kode Sumber',
    description: 'Tanpa jebakan biaya builder bulanan. Full source code diserahkan penuh via GitHub atau ZIP.',
  },
  {
    title: 'Garansi Teknis Bebas Bug 30 Hari',
    description: 'Perbaikan bug, tata letak, dan performa gratis selama 30 hari pasca-peluncuran.',
  },
  {
    title: 'Maintenance Opsional',
    description: 'Mulai dari Rp 300.000/bln (~$19/mo) untuk pembaruan konten, backup, dan monitoring.',
  },
] as const
