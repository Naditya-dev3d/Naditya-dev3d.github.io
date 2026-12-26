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
  CLIENT_GUARANTEES,
  CONTACT_LINKS,
  FREELANCE_TIERS,
  TECH_STACK_GROUPS,
  WORKFLOW_STEPS,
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
  const [currency, setCurrency] = useState<Currency>('IDR')
  const [rate, setRate] = useState(FALLBACK_RATE)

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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setServicesModalOpen(false)}
            className="absolute inset-0 bg-[#040508]/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="hud-glass relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/30"
          >
            {/* Header */}
            <div className="shrink-0 border-b border-white/10 bg-[#090B10]/95 px-5 py-4 sm:px-8 sm:py-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#D4AF37] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>FREELANCE SERVICES • NADITYA MAHARDIKA</span>
                  </div>
                  <h2
                    id="freelance-modal-title"
                    className="mt-1 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl"
                  >
                    Custom Landing Pages, Interactive 3D &amp; Living Spatial
                    Web — Built with AI-Accelerated Engineering.
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  {/* Currency Toggle */}
                  <div
                    role="group"
                    aria-label="Currency selector"
                    className="inline-flex rounded-xl border border-white/15 bg-[#0C0F16] p-1 font-mono text-xs"
                  >
                    <button
                      id="currency-toggle-idr"
                      type="button"
                      onClick={() => setCurrency('IDR')}
                      className={`cursor-pointer rounded-lg px-3 py-1.5 font-semibold transition ${
                        currency === 'IDR'
                          ? 'bg-[#D4AF37] text-[#07080B]'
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
                          ? 'bg-[#D4AF37] text-[#07080B]'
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
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-[#D4AF37]/50 hover:text-white"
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
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                    Paket Layanan &amp; Matriks Kompleksitas
                  </h3>
                  <span className="font-mono text-xs text-[#E5C158]">
                    $1 ≈ Rp {rate.toLocaleString('id-ID')}
                  </span>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  {FREELANCE_TIERS.map((tier) => (
                    <div
                      key={tier.id}
                      className={`relative rounded-2xl border p-5 transition ${
                        tier.popular
                          ? 'border-[#D4AF37]/55 bg-gradient-to-b from-[#17140D] to-[#0C0F16]'
                          : 'border-white/12 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      {tier.popular && (
                        <span className="absolute top-4 right-4 rounded-full bg-[#D4AF37] px-3 py-0.5 font-mono text-[10px] font-bold text-[#07080B]">
                          MOST POPULAR
                        </span>
                      )}

                      <span className="font-mono text-[11px] tracking-[0.14em] text-slate-400">
                        {tier.tier}
                      </span>
                      <h4 className="mt-1 font-display text-lg font-bold text-[#F8FAFC]">
                        {tier.name}
                      </h4>
                      <p className="text-xs text-slate-400">{tier.subtitle}</p>

                      <div className="mt-3 font-display text-xl font-bold text-[#E5C158] sm:text-2xl">
                        {formatTierPrice(tier, currency, rate)}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
                        <span className="rounded-md border border-white/12 bg-white/5 px-2.5 py-1 text-slate-200">
                          Complexity: {tier.complexity}
                        </span>
                        <span className="rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 text-[#E5C158]">
                          Timeline: {tier.timeline}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2 text-sm text-slate-300">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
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
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                    Alur Kerja — Proses Transparan 4 Langkah
                  </h3>
                  <span className="font-mono text-xs text-slate-400">
                    WORKFLOW
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {WORKFLOW_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <span className="font-mono text-xs font-bold text-[#D4AF37]">
                        STEP {item.step}
                      </span>
                      <h4 className="mt-1.5 font-display text-base font-semibold text-[#F8FAFC]">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. Tech Stack + Client Guarantees */}
              <section className="grid gap-5 lg:grid-cols-12">
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:col-span-7">
                  <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                    Tech Stack &amp; AI-Accelerated Workflow
                  </h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {TECH_STACK_GROUPS.map((group) => (
                      <div key={group.code}>
                        <div className="font-mono text-[10px] tracking-[0.14em] text-[#D4AF37] uppercase">
                          {group.category}
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-5">
                  {CLIENT_GUARANTEES.map((g) => (
                    <div
                      key={g.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <div className="flex items-center gap-2 font-display text-sm font-semibold text-[#F8FAFC]">
                        <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                        <span>{g.title}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {g.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Direct Booking CTA Footer */}
            <div className="shrink-0 border-t border-white/10 bg-[#090B10]/95 px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-mono text-xs text-slate-400">
                  {CONTACT_LINKS.location} • Free Discovery &amp; Fixed Quote
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    id="freelance-whatsapp-cta"
                    href={CONTACT_LINKS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold text-[#07080B] transition hover:bg-[#E5C158] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat WhatsApp</span>
                  </a>
                  <a
                    id="freelance-gmail-cta"
                    href={CONTACT_LINKS.gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#D4AF37]/50 hover:text-white sm:text-sm"
                  >
                    <Mail className="h-4 w-4 text-[#D4AF37]" />
                    <span>Email (Gmail)</span>
                  </a>
                  <a
                    id="freelance-github-cta"
                    href={CONTACT_LINKS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#D4AF37]/50 hover:text-white sm:text-sm"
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
