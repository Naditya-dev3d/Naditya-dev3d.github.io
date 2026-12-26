import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import {
  CONTACT_LINKS,
  getClientGuarantees,
  getFreelanceTiers,
  getTechStackGroups,
  getWorkflowSteps,
  type FreelanceTier,
} from '../../data/services'
import { usePortfolioStore } from '../../store/usePortfolioStore'

type Currency = 'IDR' | 'USD'
const FALLBACK_RATE = 16200

function GitHubSvg({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

function formatTierPrice(
  tier: FreelanceTier,
  currency: Currency,
  rate: number
): string {
  if (!tier.minIDR || !tier.maxIDR) {
    return currency === 'IDR'
      ? tier.priceIDR
      : tier.customPriceUSD ?? tier.priceIDR
  }
  if (currency === 'IDR') return tier.priceIDR
  const minUsd = Math.round(tier.minIDR / rate)
  const maxUsd = Math.round(tier.maxIDR / rate)
  return `$${minUsd.toLocaleString('en-US')} – $${maxUsd.toLocaleString('en-US')}${tier.plus ? '+' : ''}`
}

export function FreelanceModal() {
  const isOpen = usePortfolioStore((s) => s.isServicesModalOpen)
  const setServicesModalOpen = usePortfolioStore((s) => s.setServicesModalOpen)
  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const isLight = theme === 'light'

  const [currency, setCurrency] = useState<Currency>(lang === 'en' ? 'USD' : 'IDR')
  const [rate, setRate] = useState(FALLBACK_RATE)

  useEffect(() => {
    setCurrency(lang === 'en' ? 'USD' : 'IDR')
  }, [lang])

  useEffect(() => {
    let mounted = true
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const idr = data?.rates?.IDR
        if (mounted && typeof idr === 'number' && idr > 10000 && idr < 30000) {
          setRate(Math.round(idr))
        }
      })
      .catch(() => {
        // Keep fallback rate cleanly
      })
    return () => {
      mounted = false
    }
  }, [])

  const tiers = getFreelanceTiers(lang)
  const workflowSteps = getWorkflowSteps(lang)
  const techGroups = getTechStackGroups(lang)
  const guarantees = getClientGuarantees(lang)

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="freelance-services-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="freelance-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5"
        >
          {/* Theme-Aware Luminous Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setServicesModalOpen(false)}
            className={`absolute inset-0 backdrop-blur-md ${
              isLight ? 'bg-slate-900/35' : 'bg-[#030711]/80'
            }`}
          />

          {/* Modal Container — High-Contrast Bright White/Sky (Light) / Deep Sapphire (Dark) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className={`relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border shadow-2xl ${
              isLight
                ? 'border-sky-200/90 bg-[#F8FCFF] text-slate-900 shadow-sky-900/15'
                : 'border-cyan-400/30 bg-[#071122] text-sky-50 shadow-black/80'
            }`}
          >
            {/* Header */}
            <div
              className={`shrink-0 border-b px-5 py-4 sm:px-8 sm:py-5 ${
                isLight
                  ? 'border-sky-100 bg-gradient-to-r from-white via-[#F0F9FF] to-[#E6F7FF]'
                  : 'border-cyan-400/15 bg-gradient-to-r from-[#09162B] via-[#0B1E38] to-[#081A2E]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <div
                    className={`inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] uppercase ${
                      isLight ? 'text-sky-600' : 'text-cyan-400'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {lang === 'id'
                        ? 'LAYANAN FREELANCE • NADITYA MAHARDIKA'
                        : 'FREELANCE SERVICES • NADITYA MAHARDIKA'}
                    </span>
                  </div>
                  <h2
                    id="freelance-modal-title"
                    className={`mt-1 font-display text-xl font-bold sm:text-2xl ${
                      isLight ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {lang === 'id'
                      ? 'Landing Page Kustom, Website 3D Interaktif & Spatial Web — Direkayasa Cepat 60 FPS.'
                      : 'Custom Landing Pages, Interactive 3D & Living Spatial Web — Built with AI-Accelerated Engineering.'}
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  {/* Currency Toggle */}
                  <div
                    role="group"
                    aria-label="Currency selector"
                    className={`inline-flex rounded-xl border p-1 font-mono text-xs ${
                      isLight
                        ? 'border-sky-200 bg-white shadow-sm'
                        : 'border-cyan-400/25 bg-[#0C1D36]'
                    }`}
                  >
                    <button
                      id="currency-toggle-idr"
                      type="button"
                      onClick={() => setCurrency('IDR')}
                      className={`cursor-pointer rounded-lg px-3 py-1.5 font-semibold transition ${
                        currency === 'IDR'
                          ? isLight
                            ? 'bg-sky-600 text-white shadow-sm'
                            : 'bg-cyan-400 text-slate-950'
                          : isLight
                            ? 'text-slate-600 hover:text-sky-700'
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
                          ? isLight
                            ? 'bg-sky-600 text-white shadow-sm'
                            : 'bg-cyan-400 text-slate-950'
                          : isLight
                            ? 'text-slate-600 hover:text-sky-700'
                            : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      USD ($)
                    </button>
                  </div>

                  <button
                    id="close-freelance-modal-btn"
                    type="button"
                    onClick={() => setServicesModalOpen(false)}
                    aria-label="Close freelance services modal"
                    className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition ${
                      isLight
                        ? 'border-sky-200 bg-white text-slate-600 hover:border-sky-500 hover:bg-sky-50 hover:text-sky-700'
                        : 'border-cyan-400/25 bg-white/5 text-slate-300 hover:border-cyan-400/60 hover:text-white'
                    }`}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="hud-scroll flex-1 space-y-9 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              {/* 1. Service Packages */}
              <section>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3
                    className={`font-display text-lg font-bold sm:text-xl ${
                      isLight ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {lang === 'id'
                      ? 'Paket Layanan & Matriks Kompleksitas'
                      : 'Service Packages & Complexity Matrix'}
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                      isLight
                        ? 'bg-sky-100 text-sky-700'
                        : 'bg-cyan-400/15 text-cyan-300'
                    }`}
                  >
                    $1 ≈ Rp {rate.toLocaleString('id-ID')}
                  </span>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  {tiers.map((tier) => (
                    <div
                      key={tier.id}
                      className={`relative rounded-2xl border p-5 transition ${
                        tier.popular
                          ? isLight
                            ? 'border-sky-400 bg-gradient-to-br from-white via-sky-50/70 to-cyan-50/80 shadow-md shadow-sky-500/10'
                            : 'border-cyan-400/60 bg-gradient-to-br from-[#0E2440] to-[#0A182E] shadow-lg shadow-cyan-500/10'
                          : isLight
                            ? 'border-sky-200/80 bg-white shadow-sm hover:border-sky-400'
                            : 'border-white/12 bg-white/[0.03] hover:border-cyan-400/40'
                      }`}
                    >
                      {tier.popular && (
                        <span
                          className={`absolute top-4 right-4 rounded-full px-3 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
                            isLight
                              ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
                              : 'bg-cyan-400 text-slate-950'
                          }`}
                        >
                          {lang === 'id' ? 'PALING POPULER' : 'MOST POPULAR'}
                        </span>
                      )}

                      <span
                        className={`font-mono text-[11px] font-semibold tracking-[0.14em] ${
                          isLight ? 'text-sky-600' : 'text-cyan-300'
                        }`}
                      >
                        {tier.tier}
                      </span>
                      <h4
                        className={`mt-1 font-display text-lg font-bold ${
                          isLight ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {tier.name}
                      </h4>
                      <p
                        className={`text-xs ${
                          isLight ? 'text-slate-500' : 'text-slate-300'
                        }`}
                      >
                        {tier.subtitle}
                      </p>

                      <div
                        className={`mt-3 font-display text-xl font-bold sm:text-2xl ${
                          isLight ? 'text-blue-700' : 'text-cyan-300'
                        }`}
                      >
                        {formatTierPrice(tier, currency, rate)}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
                        <span
                          className={`rounded-lg border px-2.5 py-1 font-medium ${
                            isLight
                              ? 'border-slate-200 bg-slate-50 text-slate-700'
                              : 'border-white/15 bg-white/5 text-slate-200'
                          }`}
                        >
                          {lang === 'id' ? 'Kompleksitas' : 'Complexity'}:{' '}
                          {tier.complexity}
                        </span>
                        <span
                          className={`rounded-lg border px-2.5 py-1 font-medium ${
                            isLight
                              ? 'border-cyan-200 bg-cyan-50 text-cyan-800'
                              : 'border-cyan-400/35 bg-cyan-400/10 text-cyan-200'
                          }`}
                        >
                          {lang === 'id' ? 'Estimasi' : 'Timeline'}:{' '}
                          {tier.timeline}
                        </span>
                      </div>

                      <ul
                        className={`mt-4 space-y-2 text-sm ${
                          isLight ? 'text-slate-700' : 'text-slate-200'
                        }`}
                      >
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isLight ? 'text-sky-600' : 'text-cyan-400'
                              }`}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* 2. 4-Step Transparent Workflow */}
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h3
                    className={`font-display text-lg font-bold sm:text-xl ${
                      isLight ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {lang === 'id'
                      ? 'Alur Kerja — Proses Transparan 4 Langkah'
                      : 'Workflow — 4-Step Transparent Process'}
                  </h3>
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isLight ? 'text-sky-600' : 'text-cyan-400'
                    }`}
                  >
                    WORKFLOW
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {workflowSteps.map((item) => (
                    <div
                      key={item.step}
                      className={`rounded-2xl border p-4 ${
                        isLight
                          ? 'border-sky-200/80 bg-white shadow-sm'
                          : 'border-white/12 bg-white/[0.03]'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-bold ${
                          isLight ? 'text-sky-600' : 'text-cyan-400'
                        }`}
                      >
                        STEP {item.step}
                      </span>
                      <h4
                        className={`mt-1.5 font-display text-base font-bold ${
                          isLight ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {item.title}
                      </h4>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          isLight ? 'text-slate-600' : 'text-slate-300'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. Tech Stack + Client Guarantees */}
              <section className="grid gap-5 lg:grid-cols-12">
                <div
                  className={`rounded-2xl border p-5 lg:col-span-7 ${
                    isLight
                      ? 'border-sky-200/80 bg-white shadow-sm'
                      : 'border-white/12 bg-white/[0.03]'
                  }`}
                >
                  <h3
                    className={`font-display text-base font-bold ${
                      isLight ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {lang === 'id'
                      ? 'Tech Stack & Alur Rekayasa Berbantuan AI'
                      : 'Tech Stack & AI-Accelerated Workflow'}
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {techGroups.map((group) => (
                      <div key={group.code}>
                        <div
                          className={`font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${
                            isLight ? 'text-sky-600' : 'text-cyan-400'
                          }`}
                        >
                          {group.category}
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {group.items.map((item) => {
                            const shortLabel = item.split('—')[0].trim()
                            return (
                              <span
                                key={item}
                                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                                  isLight
                                    ? 'border-sky-200/80 bg-sky-50 text-slate-700'
                                    : 'border-cyan-400/20 bg-white/[0.05] text-sky-100'
                                }`}
                              >
                                {shortLabel}
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-5">
                  {guarantees.map((g) => (
                    <div
                      key={g.title}
                      className={`rounded-2xl border p-4 ${
                        isLight
                          ? 'border-sky-200/80 bg-white shadow-sm'
                          : 'border-white/12 bg-white/[0.03]'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 font-display text-sm font-bold ${
                          isLight ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        <ShieldCheck
                          className={`h-4 w-4 shrink-0 ${
                            isLight ? 'text-sky-600' : 'text-cyan-400'
                          }`}
                        />
                        <span>{g.title}</span>
                      </div>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          isLight ? 'text-slate-600' : 'text-slate-300'
                        }`}
                      >
                        {g.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Direct Booking CTA Footer */}
            <div
              className={`shrink-0 border-t px-5 py-4 sm:px-8 ${
                isLight
                  ? 'border-sky-100 bg-white'
                  : 'border-cyan-400/15 bg-[#09162B]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  className={`font-mono text-xs ${
                    isLight ? 'text-slate-600' : 'text-slate-300'
                  }`}
                >
                  {CONTACT_LINKS.location} •{' '}
                  {lang === 'id'
                    ? 'Konsultasi Gratis & Penawaran Pasti'
                    : 'Free Discovery & Fixed Quote'}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    id="freelance-whatsapp-cta"
                    href={CONTACT_LINKS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      isLight
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-sky-500/25 hover:from-blue-700 hover:to-cyan-600'
                        : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>
                      {lang === 'id' ? 'Chat WhatsApp' : 'WhatsApp Chat'}
                    </span>
                  </a>
                  <a
                    id="freelance-gmail-cta"
                    href={CONTACT_LINKS.gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      isLight
                        ? 'border-sky-200 bg-sky-50 text-sky-800 hover:border-sky-400 hover:bg-sky-100'
                        : 'border-cyan-400/30 bg-white/5 text-sky-100 hover:border-cyan-400/60 hover:bg-white/10'
                    }`}
                  >
                    <Mail
                      className={`h-4 w-4 ${
                        isLight ? 'text-sky-600' : 'text-cyan-400'
                      }`}
                    />
                    <span>Email (Gmail)</span>
                  </a>
                  <a
                    id="freelance-github-cta"
                    href={CONTACT_LINKS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      isLight
                        ? 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:text-sky-700'
                        : 'border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400/50 hover:text-white'
                    }`}
                  >
                    <GitHubSvg className="h-4 w-4" />
                    <span>GitHub</span>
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
