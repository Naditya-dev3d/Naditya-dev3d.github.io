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
import { GitHubIcon } from './GitHubIcon'

interface FreelanceHubModalProps {
  isOpen: boolean
  onClose: () => void
}

type Currency = 'IDR' | 'USD'

const CAPABILITIES = [
  {
    title: 'Standard Landing Pages',
    description:
      'Clean, fast, responsive, and SEO-ready landing pages for businesses, personal brands, and product launches.',
    icon: Rocket,
  },
  {
    title: 'Full-Stack Web Applications',
    description:
      'Scalable web apps with custom dashboards, interactive tools, authentication, APIs, and databases.',
    icon: Layers,
  },
  {
    title: 'Interactive 3D & WebGL Websites',
    description:
      'Custom 3D/WebGL visuals, interactive scenes, and spatial UI that can be integrated into either a Landing Page or a Full-Stack Web App.',
    icon: Box,
  },
  {
    title: '100% Custom Websites',
    description:
      "Built completely from scratch based on the client's exact vision and requirements—never restricted by pre-made templates.",
    icon: Code2,
  },
]

const PACKAGES = [
  {
    tier: 'Tier 1',
    name: 'Starter Landing Page',
    priceIDR: 'Rp 1.500.000 – Rp 3.000.000',
    priceUSD: '$150 – $350',
    complexity: 'Low–Medium',
    timeline: '3–5 Days',
    popular: false,
    includes: [
      'Custom 1-page responsive design',
      'Smooth Framer Motion animations',
      'SEO & speed optimization',
      'WhatsApp / Email lead integration',
      '2x minor revisions',
    ],
  },
  {
    tier: 'Tier 2',
    name: 'Interactive 3D Website',
    priceIDR: 'Rp 4.000.000 – Rp 8.000.000',
    priceUSD: '$400 – $900',
    complexity: 'High (WebGL / Three.js)',
    timeline: '1–2 Weeks',
    popular: true,
    includes: [
      'Custom 3D Hero Centerpiece / Spatial UI / Scroll animations',
      '60 FPS GPU optimization & mobile fallback',
      'Custom branding & bespoke UI system',
      'SEO, Open Graph & performance tuning',
      '3x minor revisions',
    ],
  },
  {
    tier: 'Tier 3',
    name: 'Full-Stack Web App',
    priceIDR: 'Rp 8.000.000 – Rp 15.000.000+',
    priceUSD: '$900 – $2,000+',
    complexity: 'Very High (Frontend + Backend + DB)',
    timeline: '2–4 Weeks',
    popular: false,
    includes: [
      'Scalable full-stack architecture',
      'Database & REST API integration',
      'Interactive dashboards, calculators, or custom logic',
      'User authentication & admin controls',
      '3x minor revisions',
    ],
  },
  {
    tier: 'Tier 4',
    name: 'Custom / Agency Sub-Contract',
    priceIDR: 'Custom Quote (Fixed-Price)',
    priceUSD: 'Custom Quote (Fixed-Price)',
    complexity: 'Tailored',
    timeline: 'Flexible',
    popular: false,
    includes: [
      'White-label frontend / 3D engineering for digital agencies',
      'Complex interactive tools & WebGL prototypes',
      'Dedicated milestone communication',
      'Clean, maintainable TypeScript handoff',
    ],
  },
]

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Fixed Quote',
    description:
      'Discuss business goals, design references, and scope. Receive a clear roadmap & fixed price with zero hidden fees.',
  },
  {
    step: '02',
    title: '50% Deposit & Development',
    description:
      'Kickoff after 50% DP (or 30/40/30 for large apps) and content handoff. Regular live-preview progress updates.',
  },
  {
    step: '03',
    title: 'Live Preview & Revisions',
    description:
      'Test on a live staging link across desktop & mobile and request up to 3 rounds of minor revisions.',
  },
  {
    step: '04',
    title: '50% Final Payment & Full Handoff',
    description:
      'Deploy to your domain + transfer 100% Full Source Code (GitHub repo or ZIP) + short usage guide.',
  },
]

const JUMP_TABS = [
  { id: 'hub-capabilities', label: 'Capabilities' },
  { id: 'hub-packages', label: 'Packages & Pricing' },
  { id: 'hub-process', label: '4-Step Process' },
  { id: 'hub-guarantees', label: 'Guarantees' },
]

export function FreelanceHubModal({ isOpen, onClose }: FreelanceHubModalProps) {
  const [currency, setCurrency] = useState<Currency>('IDR')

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
                    <span>FREELANCE SERVICES HUB • NADITYA MAHARDIKA</span>
                  </div>
                  <h2
                    id="freelance-hub-title"
                    className="font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl"
                  >
                    Custom-Built Websites &amp; Interactive 3D Experiences — Delivered
                    Faster with AI-Accelerated Engineering.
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
                {JUMP_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => scrollToSection(tab.id)}
                    className="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
                  >
                    {tab.label}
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
                    Types of Websites I Build
                  </h3>
                  <span className="font-mono text-xs text-slate-400">
                    01 // CAPABILITIES
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {CAPABILITIES.map(({ title, description, icon: Icon }) => (
                    <div
                      key={title}
                      className="rounded-2xl border border-white/10 bg-[#0B101E]/90 p-5 transition hover:border-[#00F0FF]/35"
                    >
                      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-[#00F0FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                        {title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* AI Workflow Positioning Callout */}
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#7B61FF]/35 bg-gradient-to-r from-[#00F0FF]/8 via-[#7B61FF]/10 to-transparent px-4 py-3.5 sm:px-5">
                  <div className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/30 bg-[#00F0FF]/12 text-[#00F0FF]">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[#00F0FF] uppercase">
                      AI-Accelerated Development Workflow
                    </span>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      All website services above are powered by modern AI coding
                      tools &amp; AI-accelerated workflows—allowing faster
                      development, cleaner iteration, and rapid delivery without
                      compromising custom code quality.
                    </p>
                  </div>
                </div>
              </section>

              {/* 3. Transparent Service Packages & Complexity Matrix */}
              <section id="hub-packages">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                    Transparent Service Packages &amp; Complexity Matrix
                  </h3>
                  <span className="font-mono text-xs text-[#00F0FF]">
                    Showing prices in {currency === 'IDR' ? 'Indonesian Rupiah (IDR)' : 'US Dollars (USD)'}
                  </span>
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
                          MOST POPULAR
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
                          {currency === 'IDR' ? pkg.priceIDR : pkg.priceUSD}
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
                          <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-slate-200">
                            Complexity: {pkg.complexity}
                          </span>
                          <span className="rounded-md border border-[#7B61FF]/30 bg-[#7B61FF]/10 px-2.5 py-1 text-violet-200">
                            Timeline: {pkg.timeline}
                          </span>
                        </div>

                        <ul className="mt-4 space-y-2 text-sm text-slate-300">
                          {pkg.includes.map((item) => (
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
                  <strong className="text-[#00F0FF]">100% Client Ownership Note:</strong>{' '}
                  Domain &amp; hosting are registered directly under the client&apos;s
                  name for complete, permanent ownership with zero lock-in.
                </div>
              </section>

              {/* 4. 4-Step Transparent Process */}
              <section id="hub-process">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                    How We Work — 4-Step Transparent Process
                  </h3>
                  <span className="font-mono text-xs text-slate-400">
                    03 // WORKFLOW
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {PROCESS_STEPS.map((item) => (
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
                    Client Guarantees &amp; Post-Launch Support
                  </h3>
                  <span className="font-mono text-xs text-slate-400">
                    04 // ASSURANCE
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-[#0B101E]/85 p-5">
                    <Code2 className="h-5 w-5 text-[#00F0FF]" />
                    <h4 className="mt-3 font-display text-base font-semibold text-[#F8FAFC]">
                      100% Source Code Ownership
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-300">
                      No platform lock-in or monthly builder traps. Full GitHub
                      repository or ZIP handoff upon completion.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0B101E]/85 p-5">
                    <ShieldCheck className="h-5 w-5 text-emerald-400" />
                    <h4 className="mt-3 font-display text-base font-semibold text-[#F8FAFC]">
                      30-Day Bug-Free Technical Warranty
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-300">
                      Free bug, layout, and performance fixes for 30 days after
                      launch so your site runs smoothly.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0B101E]/85 p-5">
                    <Wrench className="h-5 w-5 text-[#7B61FF]" />
                    <h4 className="mt-3 font-display text-base font-semibold text-[#F8FAFC]">
                      Optional Maintenance Plan
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-300">
                      Starting from{' '}
                      <strong className="text-[#00F0FF]">
                        {currency === 'IDR' ? 'Rp 300.000/mo' : '$30/mo'}
                      </strong>{' '}
                      for content updates, backups, and performance monitoring.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* 6. Direct Action CTA Footer inside the Hub */}
            <div className="shrink-0 border-t border-white/10 bg-[#070B16]/95 px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-400 sm:text-sm">
                  Ready to start? Reach out directly for a free discovery chat &amp;
                  fixed quote.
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
                    <span>Email Me (Gmail)</span>
                  </a>
                  <a
                    id="hub-whatsapp-cta"
                    href="https://wa.me/6285861522495?text=Hi%20Naditya,%20I%27m%20interested%20in%20your%20web%20development%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    id="hub-github-cta"
                    href="https://github.com/Naditya-dev3d"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#00F0FF]/40 hover:text-white sm:text-sm"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View GitHub Profile</span>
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
