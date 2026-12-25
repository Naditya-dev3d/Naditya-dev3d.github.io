import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Box,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Mail,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react'
import { UI_COPY, useLanguage } from '../i18n'
import { GitHubIcon } from './GitHubIcon'

interface FreelanceHubModalProps {
  isOpen: boolean
  onClose: () => void
}

type Currency = 'IDR' | 'USD'

const FALLBACK_USD_IDR_RATE = 16200

const CAPABILITY_ICONS = [Rocket, Layers, Box, Code2]

interface PackageDef {
  tier: string
  name: string
  minIDR?: number
  maxIDR?: number
  plus?: boolean
  priceIDR: string
  customLabel: { en: string; id: string }
  complexity: string
  timeline: { en: string; id: string }
  popular: boolean
  includes: { en: string[]; id: string[] }
}

const PACKAGES: PackageDef[] = [
  {
    tier: 'Tier 1',
    name: 'Starter Landing Page',
    minIDR: 1_500_000,
    maxIDR: 3_000_000,
    priceIDR: 'Rp 1.500.000 – Rp 3.000.000',
    customLabel: { en: '', id: '' },
    complexity: 'Low–Medium',
    timeline: { en: '3–5 Days', id: '3–5 Hari' },
    popular: false,
    includes: {
      en: [
        'Custom 1-page responsive design',
        'Smooth Framer Motion animations',
        'SEO & speed optimization',
        'WhatsApp / Email lead integration',
        '2x minor revisions',
      ],
      id: [
        'Desain 1 halaman kustom & responsif',
        'Animasi Framer Motion yang halus',
        'Optimasi SEO & kecepatan muat',
        'Integrasi lead WhatsApp / Email',
        '2x revisi minor',
      ],
    },
  },
  {
    tier: 'Tier 2',
    name: 'Interactive 3D Website (Landing Page / Full Site)',
    minIDR: 4_000_000,
    maxIDR: 8_000_000,
    priceIDR: 'Rp 4.000.000 – Rp 8.000.000',
    customLabel: { en: '', id: '' },
    complexity: 'High (WebGL / Three.js)',
    timeline: { en: '1–2 Weeks', id: '1–2 Minggu' },
    popular: true,
    includes: {
      en: [
        'Available for both Interactive 3D Landing Pages & Full Multi-Page Websites',
        'Custom 3D Hero Centerpiece / Spatial UI / Scroll animations',
        '60 FPS GPU optimization & mobile fallback',
        'Custom branding & bespoke UI system',
        'SEO, Open Graph & performance tuning + 3x minor revisions',
      ],
      id: [
        'Tersedia untuk Landing Page 3D Interaktif maupun Website Penuh (Multi-Halaman)',
        '3D Hero Centerpiece / Spatial UI / Animasi scroll kustom',
        'Optimasi GPU 60 FPS & fallback mobile',
        'Branding kustom & sistem UI eksklusif',
        'SEO, Open Graph & optimasi performa + 3x revisi minor',
      ],
    },
  },
  {
    tier: 'Tier 3',
    name: 'Full-Stack Web App',
    minIDR: 8_000_000,
    maxIDR: 15_000_000,
    plus: true,
    priceIDR: 'Rp 8.000.000 – Rp 15.000.000+',
    customLabel: { en: '', id: '' },
    complexity: 'Very High (Frontend + Backend + DB)',
    timeline: { en: '2–4 Weeks', id: '2–4 Minggu' },
    popular: false,
    includes: {
      en: [
        'Scalable full-stack architecture',
        'Database & REST API integration',
        'Interactive dashboards, calculators, or custom logic',
        'User authentication & admin controls',
        '3x minor revisions',
      ],
      id: [
        'Arsitektur full-stack yang skalabel',
        'Integrasi database & REST API',
        'Dashboard interaktif, kalkulator, atau logika kustom',
        'Autentikasi pengguna & kontrol admin',
        '3x revisi minor',
      ],
    },
  },
  {
    tier: 'Tier 4',
    name: 'Custom / Agency Sub-Contract',
    priceIDR: 'Custom Quote (Fixed-Price)',
    customLabel: {
      en: 'Custom Quote (Fixed-Price)',
      id: 'Penawaran Kustom (Harga Tetap)',
    },
    complexity: 'Tailored',
    timeline: { en: 'Flexible', id: 'Fleksibel' },
    popular: false,
    includes: {
      en: [
        'White-label frontend / 3D engineering for digital agencies',
        'Complex interactive tools & WebGL prototypes',
        'Dedicated milestone communication',
        'Clean, maintainable TypeScript handoff',
      ],
      id: [
        'Engineering frontend / 3D white-label untuk agensi digital',
        'Alat interaktif kompleks & prototipe WebGL',
        'Komunikasi milestone terstruktur',
        'Serah terima kode TypeScript bersih & mudah dirawat',
      ],
    },
  },
]

const JUMP_TAB_IDS = [
  'hub-capabilities',
  'hub-packages',
  'hub-process',
  'hub-guarantees',
]

function formatUSD(amountIDR: number, rate: number): string {
  const usd = Math.round(amountIDR / rate)
  return `$${usd.toLocaleString('en-US')}`
}

export function FreelanceHubModal({ isOpen, onClose }: FreelanceHubModalProps) {
  const [currency, setCurrency] = useState<Currency>('IDR')
  const [usdIdrRate, setUsdIdrRate] = useState<number>(FALLBACK_USD_IDR_RATE)
  const [isLiveRate, setIsLiveRate] = useState(false)
  const { lang } = useLanguage()
  const t = UI_COPY[lang].hub

  // Fetch real-world USD/IDR exchange rate so USD prices always match IDR prices accurately
  useEffect(() => {
    let active = true
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const rate = data?.rates?.IDR
        if (active && typeof rate === 'number' && rate > 10000 && rate < 30000) {
          setUsdIdrRate(Math.round(rate))
          setIsLiveRate(true)
        }
      })
      .catch(() => {
        // Fallback rate remains active cleanly
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const getPackagePrice = (pkg: PackageDef) => {
    if (!pkg.minIDR || !pkg.maxIDR) {
      return pkg.customLabel[lang] || pkg.priceIDR
    }
    if (currency === 'IDR') {
      return pkg.priceIDR
    }
    return `${formatUSD(pkg.minIDR, usdIdrRate)} – ${formatUSD(pkg.maxIDR, usdIdrRate)}${pkg.plus ? '+' : ''}`
  }

  const maintenancePrice =
    currency === 'IDR'
      ? lang === 'id'
        ? 'Rp 300.000/bln'
        : 'Rp 300.000/mo'
      : `${formatUSD(300_000, usdIdrRate)}/${lang === 'id' ? 'bln' : 'mo'}`

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="freelance-services-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="freelance-hub-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#02040A]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="glass-panel relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-[#00F0FF]/25"
          >
            {/* Sticky Header */}
            <div className="shrink-0 border-b border-white/10 bg-[#070B16]/95 px-5 py-4 backdrop-blur-xl sm:px-8 sm:py-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-xs text-[#00F0FF]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.badge}</span>
                  </div>
                  <h2
                    id="freelance-hub-title"
                    className="font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl"
                  >
                    {t.headline}
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  {/* Currency Toggle Switch: IDR <-> USD */}
                  <div
                    role="group"
                    aria-label="Currency toggle"
                    className="inline-flex items-center rounded-xl border border-white/15 bg-[#0B101E] p-1 font-mono text-xs"
                  >
                    <button
                      id="currency-toggle-idr"
                      type="button"
                      onClick={() => setCurrency('IDR')}
                      className={`cursor-pointer rounded-lg px-3 py-1.5 font-semibold transition ${
                        currency === 'IDR'
                          ? 'bg-[#00F0FF] text-[#05070E]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      IDR (Rp)
                    </button>
                    <button
                      id="currency-toggle-usd"
                      type="button"
                      onClick={() => setCurrency('USD')}
                      className={`cursor-pointer rounded-lg px-3 py-1.5 font-semibold transition ${
                        currency === 'USD'
                          ? 'bg-[#00F0FF] text-[#05070E]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      USD ($)
                    </button>
                  </div>

                  {/* Close Button */}
                  <button
                    id="close-freelance-hub-btn"
                    type="button"
                    onClick={onClose}
                    aria-label="Close Freelance Services Hub"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-[#00F0FF]/50 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Internal Quick-Jump Tabs */}
              <div className="mt-4 flex flex-wrap gap-2">
                {JUMP_TAB_IDS.map((id, idx) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => scrollToSection(id)}
                    className="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
                  >
                    {t.tabs[idx]}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-10 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              {/* 2. Capabilities Grid */}
              <section id="hub-capabilities">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                    {t.capTitle}
                  </h3>
                  <span className="font-mono text-xs text-slate-400">
                    {t.capTag}
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {t.capabilities.map((cap, idx) => {
                    const Icon = CAPABILITY_ICONS[idx]
                    return (
                      <div
                        key={cap.title}
                        className="rounded-2xl border border-white/10 bg-[#0B101E]/90 p-5 transition hover:border-[#00F0FF]/35"
                      >
                        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-[#00F0FF]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                          {cap.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                          {cap.description}
                        </p>
                      </div>
                    )
                  })}
                </div>

                {/* AI Workflow Positioning Callout */}
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#7B61FF]/35 bg-gradient-to-r from-[#00F0FF]/8 via-[#7B61FF]/10 to-transparent px-4 py-3.5 sm:px-5">
                  <div className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/30 bg-[#00F0FF]/12 text-[#00F0FF]">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[#00F0FF] uppercase">
                      {t.aiCalloutLabel}
                    </span>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {t.aiCalloutText}
                    </p>
                  </div>
                </div>
              </section>

              {/* 3. Transparent Service Packages & Complexity Matrix */}
              <section id="hub-packages">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                    {t.pkgTitle}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#00F0FF]">
                    <span>
                      {currency === 'IDR' ? t.showingIDR : t.showingUSD}
                    </span>
                    <span className="rounded-md border border-[#00F0FF]/25 bg-[#00F0FF]/10 px-2 py-0.5 text-[11px]">
                      {isLiveRate ? 'Live' : 'Est.'} $1 ≈ Rp{' '}
                      {usdIdrRate.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  {PACKAGES.map((pkg) => (
                    <div
                      key={pkg.tier}
                      className={`relative flex flex-col justify-between rounded-2xl border p-5 transition ${
                        pkg.popular
                          ? 'border-[#00F0FF]/55 bg-gradient-to-b from-[#0E1930] to-[#0B101E] shadow-[0_0_32px_rgba(0,240,255,0.12)]'
                          : 'border-white/10 bg-[#0B101E]/85 hover:border-white/25'
                      }`}
                    >
                      {pkg.popular && (
                        <span className="absolute top-4 right-4 rounded-full bg-[#00F0FF] px-3 py-0.5 font-mono text-[11px] font-bold text-[#05070E]">
                          {t.popularBadge}
                        </span>
                      )}

                      <div>
                        <span className="font-mono text-xs text-slate-400">
                          {pkg.tier}
                        </span>
                        <h4 className="mt-1 font-display text-lg font-bold text-[#F8FAFC]">
                          {pkg.name}
                        </h4>
                        <div className="mt-2 font-display text-xl font-bold text-[#00F0FF] sm:text-2xl">
                          {getPackagePrice(pkg)}
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
                          <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-slate-200">
                            {t.complexityLabel} {pkg.complexity}
                          </span>
                          <span className="rounded-md border border-[#7B61FF]/30 bg-[#7B61FF]/10 px-2.5 py-1 text-violet-200">
                            {t.timelineLabel} {pkg.timeline[lang]}
                          </span>
                        </div>

                        <ul className="mt-4 space-y-2 text-sm text-slate-300">
                          {pkg.includes[lang].map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Explicit Ownership Note */}
                <div className="mt-4 rounded-xl border border-[#00F0FF]/20 bg-[#00F0FF]/5 px-4 py-3 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  <strong className="text-[#00F0FF]">{t.ownershipTitle}</strong>{' '}
                  {t.ownershipText}
                </div>
              </section>

              {/* 4. 4-Step Transparent Process */}
              <section id="hub-process">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                    {t.processTitle}
                  </h3>
                  <span className="font-mono text-xs text-slate-400">
                    {t.processTag}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {t.processSteps.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-white/10 bg-[#0B101E]/85 p-4"
                    >
                      <span className="font-mono text-xs font-bold text-[#00F0FF]">
                        STEP {item.step}
                      </span>
                      <h4 className="mt-1.5 font-display text-base font-semibold text-[#F8FAFC]">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Client Guarantees & Post-Launch Support */}
              <section id="hub-guarantees">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                    {t.guaranteesTitle}
                  </h3>
                  <span className="font-mono text-xs text-slate-400">
                    {t.guaranteesTag}
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-[#0B101E]/85 p-5">
                    <Code2 className="h-5 w-5 text-[#00F0FF]" />
                    <h4 className="mt-3 font-display text-base font-semibold text-[#F8FAFC]">
                      {t.g1Title}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-300">{t.g1Desc}</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0B101E]/85 p-5">
                    <ShieldCheck className="h-5 w-5 text-emerald-400" />
                    <h4 className="mt-3 font-display text-base font-semibold text-[#F8FAFC]">
                      {t.g2Title}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-300">{t.g2Desc}</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0B101E]/85 p-5">
                    <Wrench className="h-5 w-5 text-[#7B61FF]" />
                    <h4 className="mt-3 font-display text-base font-semibold text-[#F8FAFC]">
                      {t.g3Title}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-300">
                      {t.g3Prefix}{' '}
                      <strong className="text-[#00F0FF]">
                        {maintenancePrice}
                      </strong>{' '}
                      {t.g3Suffix}
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* 6. Direct Action CTA Footer inside the Hub */}
            <div className="shrink-0 border-t border-white/10 bg-[#070B16]/95 px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-400 sm:text-sm">
                  {t.footerPrompt}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    id="hub-email-cta"
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=nadityamahardika089@gmail.com&su=Project%20Inquiry%20-%20Custom%20Website"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#00F0FF] px-4 py-2.5 text-xs font-semibold text-[#05070E] transition hover:bg-[#33f3ff] sm:text-sm"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t.emailBtn}</span>
                  </a>
                  <a
                    id="hub-whatsapp-cta"
                    href="https://wa.me/6285861522495?text=Hi%20Naditya,%20I%27m%20interested%20in%20your%20web%20development%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.waBtn}</span>
                  </a>
                  <a
                    id="hub-github-cta"
                    href="https://github.com/Naditya-dev3d"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#00F0FF]/40 hover:text-white sm:text-sm"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>{t.ghBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
