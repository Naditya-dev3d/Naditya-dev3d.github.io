import React, { createContext, useContext } from 'react'

export type Lang = 'en' | 'id'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
})

export function LanguageProvider({
  lang,
  setLang,
  children,
}: {
  lang: Lang
  setLang: (lang: Lang) => void
  children: React.ReactNode
}) {
  const toggleLang = () => setLang(lang === 'en' ? 'id' : 'en')
  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

export const UI_COPY = {
  en: {
    nav: {
      available: 'Available for Hire',
      overview: 'Overview',
      projects: 'Projects (03)',
      arsenal: 'Tech & AI Stack',
      about: 'About',
      freelanceServices: 'Freelance Services',
    },
    hero: {
      eyebrow: 'FULL-STACK & 3D WEB DEVELOPER • BALI, INDONESIA (GMT+8)',
      headline:
        'Building High-Converting Landing Pages, Interactive 3D Websites & Scalable Web Apps.',
      subtitle:
        'Custom-built from scratch to match your vision—combining modern full-stack engineering with an AI-accelerated workflow.',
      exploreProjects: 'Explore My Projects',
      freelanceCta: 'Freelance Services & Pricing',
      stats: [
        '3+ Live Interactive Projects',
        '100% Custom Code',
        'AI-Accelerated Delivery',
        '30-Day Warranty',
      ],
    },
    projects: {
      eyebrow: '01 // FEATURED LIVE PROJECTS (03)',
      title: 'Interactive Web Applications Built & Shipped Live.',
      subtitle:
        'Every project below is live in production—featuring real-time 3D WebGL visuals, custom HTML5 Canvas analytics, and modular game logic. Inspect the galleries or launch any live demo directly.',
      hint: 'Hover cards for 3D spatial tilt • Click Gallery for HD view',
      flagship: 'Flagship 3D Build',
      hdGallery: 'HD Gallery',
      complexity: 'COMPLEXITY:',
      liveDemo: 'Live Demo',
      githubRepo: 'GitHub Repo',
      inspectDetails: 'Inspect Details & Gallery',
      modalOverview: 'Project Overview',
      modalFeatures: 'Verified Interactive Features',
      modalChallenge: 'Core Challenge:',
      modalArchitecture: 'ARCHITECTURE NOTES',
      modalTechStack: 'TECH STACK',
    },
    arsenal: {
      eyebrow: '02 // TECHNICAL ARSENAL & WORKFLOW',
      title: 'How I Engineer Interactive & Scalable Web Experiences.',
      subtitle:
        'Combining real-time 3D graphics, clean full-stack architecture, and an AI-accelerated engineering workflow to deliver custom websites faster with zero template lock-in.',
      card1Title: 'Frontend & Interactive 3D',
      card1Desc:
        'Procedural WebGL scenes, physically-based materials, smooth 60 FPS micro-interactions, and responsive spatial interfaces engineered for both desktop and mobile GPUs.',
      card2Title: 'Full-Stack & Architecture',
      card2Desc:
        'Clean modular codebases, automated CI/CD pipelines, fast static and API-driven deployments, and reliable data workflows.',
      card3Badge: 'AI-ACCELERATED WORKFLOW',
      card3Title: 'AI-Integrated Engineering Workflow',
      card3Desc:
        'Modern AI coding tools are embedded directly into my development workflow across every website service—accelerating UI prototyping, stress-testing complex logic, and shipping custom-built websites faster while every architecture decision, animation curve, and line of code is reviewed and refined for production maintainability.',
      card3Pillars: [
        {
          title: 'Rapid Iteration',
          desc: 'Faster concept-to-staging previews with live feedback loops.',
        },
        {
          title: 'Logic Precision',
          desc: 'Automated edge-case verification for calculators, games, and APIs.',
        },
        {
          title: 'Zero Lock-In',
          desc: '100% clean, custom source code handed over directly to you.',
        },
      ],
      card4Badge: 'OPEN FOR PROJECTS',
      card4Title: 'Bali, Indonesia (WITA / GMT+8)',
      card4BioStart: "I'm",
      card4BioEnd:
        'an independent Full-Stack & 3D Web Developer collaborating with startups, UMKM, and international remote clients across Indonesia, APAC, Europe, and the US.',
      timezone: 'Timezone: WITA (UTC+8) • Async & Live Calls',
      languages: 'Languages: Bahasa Indonesia & English',
    },
    footer: {
      eyebrow: 'READY TO LAUNCH YOUR NEXT BUILD?',
      title: 'Have a Custom Website or 3D Project in Mind?',
      subtitle:
        'Inspect transparent IDR & USD packages, review the 4-step delivery process, or start a direct conversation about your project scope.',
      openHub: 'Open Freelance Services Hub',
      copyright:
        '© 2026 Naditya Mahardika (Naditya-dev3d) • Built with React, Three.js & AI-Accelerated Workflow',
    },
    hub: {
      badge: 'FREELANCE SERVICES HUB • NADITYA MAHARDIKA',
      headline:
        'Custom-Built Websites & Interactive 3D Experiences — Delivered Faster with AI-Accelerated Engineering.',
      tabs: ['Capabilities', 'Packages & Pricing', '4-Step Process', 'Guarantees'],
      capTitle: 'Types of Websites I Build',
      capTag: '01 // CAPABILITIES',
      capabilities: [
        {
          title: 'Standard Landing Pages',
          description:
            'Clean, fast, responsive, and SEO-ready landing pages for businesses, personal brands, and product launches.',
        },
        {
          title: 'Full-Stack Web Applications',
          description:
            'Scalable web apps with custom dashboards, interactive tools, authentication, APIs, and databases.',
        },
        {
          title: 'Interactive 3D & WebGL Websites',
          description:
            'Custom 3D/WebGL visuals, interactive scenes, and spatial UI that can be integrated into either a Landing Page or a Full-Stack Web App.',
        },
        {
          title: '100% Custom Websites',
          description:
            "Built completely from scratch based on the client's exact vision and requirements—never restricted by pre-made templates.",
        },
      ],
      aiCalloutLabel: 'AI-Accelerated Development Workflow',
      aiCalloutText:
        'All website services above are powered by modern AI coding tools & AI-accelerated workflows—allowing faster development, cleaner iteration, and rapid delivery without compromising custom code quality.',
      pkgTitle: 'Transparent Service Packages & Complexity Matrix',
      showingIDR: 'Showing prices in Indonesian Rupiah (IDR)',
      showingUSD: 'Showing prices in US Dollars (USD)',
      popularBadge: 'MOST POPULAR',
      complexityLabel: 'Complexity:',
      timelineLabel: 'Timeline:',
      ownershipTitle: '100% Client Ownership Note:',
      ownershipText:
        "Domain & hosting are registered directly under the client's name for complete, permanent ownership with zero lock-in.",
      processTitle: 'Workflow — 4-Step Transparent Process',
      processTag: '03 // WORKFLOW',
      processSteps: [
        {
          step: '01',
          title: 'Discovery & Fixed Quote',
          description:
            'Discuss your business goals, visual references, and required features. You will receive a clear scope of work, timeline estimate, and fixed price with zero hidden fees.',
        },
        {
          step: '02',
          title: 'Design & Development',
          description:
            'Development kicks off after confirming the 50% deposit (or 30/40/30 milestones for large apps) and receiving your assets. You will receive regular progress updates along the way.',
        },
        {
          step: '03',
          title: 'Live Preview & Revisions',
          description:
            'Test your website directly via a live preview on both desktop and mobile devices, then request up to 3 rounds of minor revisions until every detail meets your expectations.',
        },
        {
          step: '04',
          title: 'Launch & Full Handover',
          description:
            'Upon the final 50% payment, your website is published directly to your domain along with 100% full source code handover (GitHub or ZIP) and a concise usage guide.',
        },
      ],
      guaranteesTitle: 'Client Guarantees & Post-Launch Support',
      guaranteesTag: '04 // ASSURANCE',
      g1Title: '100% Source Code Ownership',
      g1Desc:
        'No platform lock-in or monthly builder traps. Full GitHub repository or ZIP handoff upon completion.',
      g2Title: '30-Day Bug-Free Technical Warranty',
      g2Desc:
        'Free bug, layout, and performance fixes for 30 days after launch so your site runs smoothly.',
      g3Title: 'Optional Maintenance Plan',
      g3Prefix: 'Starting from',
      g3Suffix: 'for content updates, backups, and performance monitoring.',
      footerPrompt:
        'Ready to start? Reach out directly for a free discovery chat & fixed quote.',
      emailBtn: 'Email Me (Gmail)',
      waBtn: 'Chat on WhatsApp',
      ghBtn: 'View GitHub Profile',
    },
  },
  id: {
    nav: {
      available: 'Tersedia untuk Proyek',
      overview: 'Ringkasan',
      projects: 'Proyek (03)',
      arsenal: 'Teknologi & AI',
      about: 'Tentang',
      freelanceServices: 'Layanan Freelance',
    },
    hero: {
      eyebrow: 'FULL-STACK & 3D WEB DEVELOPER • BALI, INDONESIA (WITA)',
      headline:
        'Membangun Landing Page Berkonversi Tinggi, Website 3D Interaktif & Aplikasi Web Skalabel.',
      subtitle:
        'Dibangun khusus dari nol sesuai visi Anda—memadukan rekayasa full-stack modern dengan alur kerja dipercepat AI.',
      exploreProjects: 'Jelajahi Proyek Saya',
      freelanceCta: 'Layanan & Harga Freelance',
      stats: [
        '3+ Proyek Interaktif Live',
        '100% Kode Kustom',
        'Pengerjaan Dipercepat AI',
        'Garansi 30 Hari',
      ],
    },
    projects: {
      eyebrow: '01 // PROYEK LIVE UNGGULAN (03)',
      title: 'Aplikasi Web Interaktif yang Sudah Dibangun & Live.',
      subtitle:
        'Setiap proyek di bawah ini aktif di produksi—menampilkan visual 3D WebGL real-time, analitik HTML5 Canvas kustom, dan logika game modular. Jelajahi galeri atau coba demo live langsung.',
      hint: 'Arahkan kursor untuk efek tilt 3D • Klik Galeri untuk tampilan HD',
      flagship: 'Proyek 3D Unggulan',
      hdGallery: 'Galeri HD',
      complexity: 'KOMPLEKSITAS:',
      liveDemo: 'Demo Live',
      githubRepo: 'Repo GitHub',
      inspectDetails: 'Detail & Galeri',
      modalOverview: 'Ringkasan Proyek',
      modalFeatures: 'Fitur Interaktif Terverifikasi',
      modalChallenge: 'Tantangan Utama:',
      modalArchitecture: 'CATATAN ARSITEKTUR',
      modalTechStack: 'TEKNOLOGI',
    },
    arsenal: {
      eyebrow: '02 // KEAHLIAN TEKNIS & ALUR KERJA',
      title: 'Cara Saya Membangun Pengalaman Web Interaktif & Skalabel.',
      subtitle:
        'Memadukan grafis 3D real-time, arsitektur full-stack yang bersih, dan alur kerja rekayasa dipercepat AI untuk menghadirkan website kustom lebih cepat tanpa ketergantungan template.',
      card1Title: 'Frontend & 3D Interaktif',
      card1Desc:
        'Adegan WebGL prosedural, material fisik realistis, mikro-interaksi mulus 60 FPS, dan antarmuka spasial responsif yang dioptimalkan untuk GPU desktop maupun mobile.',
      card2Title: 'Full-Stack & Arsitektur',
      card2Desc:
        'Basis kode modular yang bersih, pipeline CI/CD otomatis, deployment statis maupun berbasis API yang cepat, serta alur data yang andal.',
      card3Badge: 'ALUR KERJA DIPERCEPAT AI',
      card3Title: 'Alur Kerja Rekayasa Terintegrasi AI',
      card3Desc:
        'Alat pemrograman AI modern terintegrasi langsung ke alur kerja pengembangan di seluruh layanan website—mempercepat prototipe UI, menguji logika kompleks, dan merilis website kustom lebih cepat sambil memastikan setiap keputusan arsitektur dan baris kode ditinjau untuk kualitas produksi.',
      card3Pillars: [
        {
          title: 'Iterasi Cepat',
          desc: 'Preview konsep ke staging lebih cepat dengan umpan balik langsung.',
        },
        {
          title: 'Presisi Logika',
          desc: 'Verifikasi menyeluruh untuk kalkulator, game, dan integrasi API.',
        },
        {
          title: 'Bebas Lock-In',
          desc: '100% kode sumber kustom bersih diserahkan penuh kepada Anda.',
        },
      ],
      card4Badge: 'TERBUKA UNTUK PROYEK',
      card4Title: 'Bali, Indonesia (WITA / GMT+8)',
      card4BioStart: 'Saya',
      card4BioEnd:
        'Full-Stack & 3D Web Developer independen yang berkolaborasi dengan startup, UMKM, dan klien internasional di Indonesia, Asia-Pasifik, Eropa, hingga AS.',
      timezone: 'Zona Waktu: WITA (UTC+8) • Async & Meeting Online',
      languages: 'Bahasa: Bahasa Indonesia & Inggris',
    },
    footer: {
      eyebrow: 'SIAP MELUNCURKAN PROYEK ANDA?',
      title: 'Punya Ide Website Kustom atau Proyek 3D?',
      subtitle:
        'Lihat paket harga transparan dalam IDR & USD, pelajari proses pengerjaan 4 langkah, atau mulai diskusi langsung mengenai kebutuhan proyek Anda.',
      openHub: 'Buka Hub Layanan Freelance',
      copyright:
        '© 2026 Naditya Mahardika (Naditya-dev3d) • Dibangun dengan React, Three.js & Alur Kerja Dipercepat AI',
    },
    hub: {
      badge: 'HUB LAYANAN FREELANCE • NADITYA MAHARDIKA',
      headline:
        'Website Kustom & Pengalaman 3D Interaktif — Selesai Lebih Cepat dengan Rekayasa Dipercepat AI.',
      tabs: ['Jenis Layanan', 'Paket & Harga', 'Proses 4 Langkah', 'Garansi'],
      capTitle: 'Jenis Website yang Saya Bangun',
      capTag: '01 // KAPABILITAS',
      capabilities: [
        {
          title: 'Standard Landing Pages',
          description:
            'Landing page bersih, cepat, responsif, dan siap SEO untuk bisnis, personal brand, dan peluncuran produk.',
        },
        {
          title: 'Full-Stack Web Applications',
          description:
            'Aplikasi web skalabel dengan dashboard kustom, alat interaktif, autentikasi, API, dan database.',
        },
        {
          title: 'Interactive 3D & WebGL Websites',
          description:
            'Visual 3D/WebGL kustom, adegan interaktif, dan UI spasial yang dapat diintegrasikan ke Landing Page maupun Aplikasi Web Full-Stack.',
        },
        {
          title: '100% Custom Websites',
          description:
            'Dibangun sepenuhnya dari nol sesuai visi dan kebutuhan klien—tanpa batasan template siap pakai.',
        },
      ],
      aiCalloutLabel: 'Alur Kerja Pengembangan Dipercepat AI',
      aiCalloutText:
        'Seluruh layanan website di atas didukung oleh alat pemrograman AI modern & alur kerja dipercepat AI—memungkinkan pengembangan lebih cepat, iterasi lebih rapi, dan pengiriman tepat waktu tanpa mengorbankan kualitas kode kustom.',
      pkgTitle: 'Paket Layanan Transparan & Matriks Kompleksitas',
      showingIDR: 'Menampilkan harga dalam Rupiah (IDR)',
      showingUSD: 'Menampilkan harga dalam Dolar AS (USD)',
      popularBadge: 'PALING POPULER',
      complexityLabel: 'Kompleksitas:',
      timelineLabel: 'Estimasi:',
      ownershipTitle: 'Catatan 100% Kepemilikan Klien:',
      ownershipText:
        'Domain & hosting didaftarkan langsung atas nama klien untuk kepemilikan penuh dan permanen tanpa ketergantungan platform.',
      processTitle: 'Alur Kerja — Proses Transparan 4 Langkah',
      processTag: '03 // ALUR KERJA',
      processSteps: [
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
      ],
      guaranteesTitle: 'Jaminan Klien & Dukungan Pasca-Rilis',
      guaranteesTag: '04 // JAMINAN',
      g1Title: '100% Kepemilikan Kode Sumber',
      g1Desc:
        'Tanpa jebakan biaya langganan builder bulanan. Serah terima penuh repositori GitHub atau file ZIP setelah selesai.',
      g2Title: 'Garansi Teknis Bebas Bug 30 Hari',
      g2Desc:
        'Perbaikan bug, tata letak, dan performa gratis selama 30 hari setelah rilis agar website berjalan mulus.',
      g3Title: 'Paket Maintenance Opsional',
      g3Prefix: 'Mulai dari',
      g3Suffix: 'untuk pembaruan konten, backup, dan pemantauan performa.',
      footerPrompt:
        'Siap memulai? Hubungi langsung untuk konsultasi gratis & penawaran harga pasti.',
      emailBtn: 'Kirim Email (Gmail)',
      waBtn: 'Chat via WhatsApp',
      ghBtn: 'Lihat Profil GitHub',
    },
  },
} as const
