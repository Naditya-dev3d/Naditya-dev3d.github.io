import { motion } from 'framer-motion'
import { ArrowDownRight, Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { UI_COPY, useLanguage } from '../i18n'
import { HeroCanvas3D } from './HeroCanvas3D'

interface HeroSectionProps {
  theme: 'dark' | 'light'
  onOpenFreelanceHub: () => void
}

const STAT_ICONS = [Layers, Zap, Sparkles, ShieldCheck]

export function HeroSection({ theme, onOpenFreelanceHub }: HeroSectionProps) {
  const { lang } = useLanguage()
  const t = UI_COPY[lang].hero

  return (
    <section
      id="overview"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Full-Viewport Procedural 3D Canvas */}
      <HeroCanvas3D theme={theme} />

      {/* Foreground Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/25 bg-[#0B101E]/75 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#00F0FF] uppercase sm:text-xs">
              {t.eyebrow}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem]"
          >
            {t.headline}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {t.subtitle}
          </motion.p>

          {/* Dual CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              id="hero-explore-projects-btn"
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#00F0FF] px-6 py-3.5 text-sm font-semibold text-[#05070E] shadow-[0_0_28px_rgba(0,240,255,0.35)] transition hover:bg-[#33f3ff] hover:shadow-[0_0_36px_rgba(0,240,255,0.5)] active:scale-[0.98]"
            >
              <span>{t.exploreProjects}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              id="hero-freelance-cta-btn"
              type="button"
              onClick={onOpenFreelanceHub}
              className="glass-panel glass-panel-hover inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4 text-[#00F0FF]" />
              <span>{t.freelanceCta}</span>
            </button>
          </motion.div>

          {/* Quick Stats Bar (Glass Pills) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-12 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3"
          >
            {t.stats.map((label, idx) => {
              const Icon = STAT_ICONS[idx]
              return (
                <div
                  key={label}
                  className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[11px] text-slate-200 sm:text-xs"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[#00F0FF]" />
                  <span>{label}</span>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
