import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  Box,
  Gem,
  Layers,
  Move3d,
  Orbit,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import { UI_COPY, useLanguage } from '../i18n'
import { HeroCanvas3D, type HeroModelType } from './HeroCanvas3D'

interface HeroSectionProps {
  theme: 'dark' | 'light'
  onOpenFreelanceHub: () => void
}

const STAT_ICONS = [Layers, Zap, Sparkles, ShieldCheck]

const MODEL_OPTIONS: {
  id: HeroModelType
  label: { en: string; id: string }
  icon: typeof Box
}[] = [
  { id: 'knot', label: { en: 'Torus Knot', id: 'Torus Knot' }, icon: Box },
  { id: 'crystal', label: { en: 'Crystal Prism', id: 'Prisma Kristal' }, icon: Gem },
  { id: 'gyro', label: { en: 'Cyber Gyro', id: 'Giroskop 3D' }, icon: Orbit },
]

export function HeroSection({ theme, onOpenFreelanceHub }: HeroSectionProps) {
  const [modelType, setModelType] = useState<HeroModelType>('knot')
  const { lang } = useLanguage()
  const t = UI_COPY[lang].hero

  return (
    <section
      id="overview"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-24"
    >
      {/* Full-Viewport Interactive 3D Canvas (Drag to Rotate 360°) */}
      <HeroCanvas3D theme={theme} modelType={modelType} />

      {/* Foreground Hero Content (pointer-events-none on empty canvas areas so 3D drag works smoothly) */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto max-w-2xl">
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

      {/* Ultra-Compact Floating 3D Model Selector Pill in Bottom-Right Corner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.42 }}
        className="pointer-events-auto absolute right-4 bottom-5 z-20 sm:right-8 sm:bottom-7"
      >
        <div
          title={
            lang === 'id'
              ? 'Pilih model 3D & geser latar untuk memutar 360°'
              : 'Switch 3D model & drag canvas to rotate 360°'
          }
          className="glass-panel inline-flex items-center gap-1 rounded-full p-1"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#00F0FF]"
          >
            <Move3d className="h-3.5 w-3.5" />
          </span>
          {MODEL_OPTIONS.map(({ id, label, icon: Icon }) => {
            const active = modelType === id
            return (
              <button
                key={id}
                id={`hero-3d-model-${id}`}
                type="button"
                onClick={() => setModelType(id)}
                aria-label={label[lang]}
                title={label[lang]}
                className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 font-mono text-[10px] font-semibold transition ${
                  active
                    ? 'bg-[#00F0FF] text-[#05070E]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-[#00F0FF]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label[lang]}</span>
              </button>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
