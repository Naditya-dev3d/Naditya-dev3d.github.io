import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Layers,
  Target,
  Users,
  X,
} from 'lucide-react'
import type { ComplexityLevel, WireframeVariant } from '../../data/projects'
import { usePortfolioStore } from '../../store/usePortfolioStore'

function GitHubSvg({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

const COMPLEXITY_BARS: Record<ComplexityLevel, number> = {
  Intermediate: 3,
  Advanced: 4,
  Expert: 5,
}

interface ModalAccentTheme {
  accentHex: string
  stageGradientLight: string
  stageGradientDark: string
  badgeLight: string
  badgeDark: string
  ctaClass: string
  barClass: string
}

const MODAL_THEMES: Record<WireframeVariant, ModalAccentTheme> = {
  clinic: {
    accentHex: '#059669',
    stageGradientLight: 'from-emerald-50 via-white to-teal-50',
    stageGradientDark: 'from-emerald-950/80 via-slate-900 to-teal-950/70',
    badgeLight: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    badgeDark: 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300',
    ctaClass: 'bg-emerald-600 text-white hover:bg-emerald-700',
    barClass: 'from-emerald-500 to-teal-400',
  },
  fintech: {
    accentHex: '#4F46E5',
    stageGradientLight: 'from-indigo-50 via-white to-amber-50/70',
    stageGradientDark: 'from-indigo-950/80 via-slate-900 to-amber-950/50',
    badgeLight: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    badgeDark: 'border-indigo-500/35 bg-indigo-500/15 text-indigo-300',
    ctaClass: 'bg-indigo-600 text-white hover:bg-indigo-700',
    barClass: 'from-indigo-600 to-amber-500',
  },
  scrollytelling: {
    accentHex: '#E11D48',
    stageGradientLight: 'from-rose-50 via-white to-amber-50/70',
    stageGradientDark: 'from-rose-950/80 via-slate-900 to-amber-950/50',
    badgeLight: 'border-rose-200 bg-rose-50 text-rose-800',
    badgeDark: 'border-rose-500/35 bg-rose-500/15 text-rose-300',
    ctaClass: 'bg-rose-600 text-white hover:bg-rose-700',
    barClass: 'from-rose-600 to-amber-500',
  },
  sanctuary: {
    accentHex: '#EA580C',
    stageGradientLight: 'from-orange-50 via-white to-teal-50/70',
    stageGradientDark: 'from-orange-950/80 via-slate-900 to-teal-950/50',
    badgeLight: 'border-orange-200 bg-orange-50 text-orange-800',
    badgeDark: 'border-orange-500/35 bg-orange-500/15 text-orange-300',
    ctaClass: 'bg-orange-600 text-white hover:bg-orange-700',
    barClass: 'from-orange-500 to-teal-500',
  },
  brutalist: {
    accentHex: '#6D28D9',
    stageGradientLight: 'from-violet-50 via-white to-blue-50',
    stageGradientDark: 'from-violet-950/80 via-slate-900 to-blue-950/70',
    badgeLight: 'border-violet-200 bg-violet-50 text-violet-800',
    badgeDark: 'border-violet-500/35 bg-violet-500/15 text-violet-300',
    ctaClass: 'bg-violet-600 text-white hover:bg-violet-700',
    barClass: 'from-violet-600 to-blue-500',
  },
  game: {
    accentHex: '#C026D3',
    stageGradientLight: 'from-fuchsia-50 via-white to-sky-50',
    stageGradientDark: 'from-fuchsia-950/80 via-slate-900 to-sky-950/70',
    badgeLight: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-800',
    badgeDark: 'border-fuchsia-500/35 bg-fuchsia-500/15 text-fuchsia-300',
    ctaClass: 'bg-fuchsia-600 text-white hover:bg-fuchsia-700',
    barClass: 'from-fuchsia-600 to-sky-500',
  },
}

export function ProjectDetailModal() {
  const selectedProject = usePortfolioStore((s) => s.selectedProject)
  const selectedSlideIndex = usePortfolioStore((s) => s.selectedSlideIndex)
  const closeProjectModal = usePortfolioStore((s) => s.closeProjectModal)
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'

  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    setSlideIdx(selectedSlideIndex)
  }, [selectedProject?.id, selectedSlideIndex])

  useEffect(() => {
    if (!selectedProject) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSlideIdx((prev) => (prev + 1) % selectedProject.slides.length)
      } else if (e.key === 'ArrowLeft') {
        setSlideIdx(
          (prev) =>
            (prev - 1 + selectedProject.slides.length) %
            selectedProject.slides.length
        )
      } else if (e.key === 'Escape') {
        closeProjectModal()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedProject, closeProjectModal])

  const accentTheme = selectedProject
    ? MODAL_THEMES[selectedProject.wireframeVariant]
    : MODAL_THEMES.clinic

  return (
    <AnimatePresence>
      {selectedProject && (
        <div
          id="project-detail-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProjectModal}
            className={`absolute inset-0 backdrop-blur-md ${
              isLight ? 'bg-slate-900/45' : 'bg-[#040508]/85'
            }`}
          />

          {/* High-Contrast Theme-Aware Modal */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className={`relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border shadow-2xl ${
              isLight
                ? 'border-slate-200 bg-white text-slate-900'
                : 'border-white/15 bg-[#0A0F1A] text-slate-50'
            }`}
          >
            {/* Branded Top Accent Bar */}
            <div
              className="h-1.5 w-full shrink-0"
              style={{ backgroundColor: accentTheme.accentHex }}
            />

            {/* Header */}
            <div
              className={`flex shrink-0 items-start justify-between gap-4 border-b px-5 py-4 sm:px-7 ${
                isLight
                  ? 'border-slate-200 bg-slate-50/90'
                  : 'border-white/10 bg-[#0D1422]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
                  <span style={{ color: accentTheme.accentHex }}>
                    {selectedProject.categoryModel}
                  </span>
                  {selectedProject.branchLabel && (
                    <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>
                      • {selectedProject.branchLabel}
                    </span>
                  )}
                </div>
                <h2
                  id="project-modal-title"
                  className={`mt-1 font-display text-xl font-bold sm:text-2xl ${
                    isLight ? 'text-slate-900' : 'text-slate-50'
                  }`}
                >
                  {selectedProject.title}
                </h2>
              </div>

              <button
                id="close-project-modal-btn"
                type="button"
                onClick={closeProjectModal}
                aria-label="Close project detail modal"
                className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition ${
                  isLight
                    ? 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/40 hover:text-white'
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="hud-scroll flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
              {/* Visual Preview Stage */}
              <div className="space-y-3">
                <div
                  className={`relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br p-5 sm:p-7 ${
                    isLight
                      ? `border-slate-200 ${accentTheme.stageGradientLight}`
                      : `border-white/15 ${accentTheme.stageGradientDark}`
                  }`}
                >
                  {selectedProject.slides[slideIdx]?.screenshotUrl ? (
                    <img
                      src={selectedProject.slides[slideIdx].screenshotUrl}
                      alt={selectedProject.slides[slideIdx].title}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  ) : (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-35"
                        style={{
                          backgroundImage: isLight
                            ? 'linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)'
                            : 'linear-gradient(to right, rgba(226,232,240,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.08) 1px, transparent 1px)',
                          backgroundSize: '40px 40px',
                        }}
                      />

                      <div className="relative z-10 flex items-center justify-between font-mono text-xs">
                        <span
                          className={`rounded-md border px-2.5 py-1 font-semibold ${
                            isLight ? accentTheme.badgeLight : accentTheme.badgeDark
                          }`}
                        >
                          {selectedProject.slides[slideIdx]?.code} • VISUAL PREVIEW
                        </span>
                        <span
                          className={`rounded-md border px-2.5 py-1 font-semibold ${
                            isLight
                              ? 'border-slate-200 bg-white/90 text-slate-800'
                              : 'border-white/15 bg-white/10 text-slate-200'
                          }`}
                        >
                          {selectedProject.slides[slideIdx]?.metricLabel}
                        </span>
                      </div>

                      <div className="relative z-10 my-auto max-w-2xl py-4">
                        <div
                          className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase"
                          style={{ color: accentTheme.accentHex }}
                        >
                          {selectedProject.categoryModel}
                        </div>
                        <h3
                          className={`mt-2 font-display text-2xl font-bold sm:text-3xl ${
                            isLight ? 'text-slate-900' : 'text-slate-50'
                          }`}
                        >
                          {selectedProject.slides[slideIdx]?.title}
                        </h3>
                        <p
                          className={`mt-2 text-sm font-medium ${
                            isLight ? 'text-slate-700' : 'text-slate-200'
                          }`}
                        >
                          {selectedProject.slides[slideIdx]?.subtitle}
                        </p>
                        <p
                          className={`mt-3 text-xs leading-relaxed ${
                            isLight ? 'text-slate-600' : 'text-slate-300'
                          }`}
                        >
                          {selectedProject.themeSummary}
                        </p>
                      </div>

                      <div
                        className={`relative z-10 flex items-center justify-between border-t pt-3 font-mono text-[11px] ${
                          isLight
                            ? 'border-slate-200 text-slate-500'
                            : 'border-white/10 text-slate-400'
                        }`}
                      >
                        <span>
                          Slide {slideIdx + 1} / {selectedProject.slides.length}
                        </span>
                        <span>High-Res Showcase Slot</span>
                      </div>
                    </>
                  )}

                  {/* Prev / Next Slide Controls */}
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx(
                        (prev) =>
                          (prev - 1 + selectedProject.slides.length) %
                          selectedProject.slides.length
                      )
                    }
                    aria-label="Previous preview slide"
                    className={`absolute top-1/2 left-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition ${
                      isLight
                        ? 'border-slate-300 bg-white/95 text-slate-800 hover:bg-slate-900 hover:text-white'
                        : 'border-white/20 bg-slate-900/85 text-white hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx(
                        (prev) => (prev + 1) % selectedProject.slides.length
                      )
                    }
                    aria-label="Next preview slide"
                    className={`absolute top-1/2 right-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition ${
                      isLight
                        ? 'border-slate-300 bg-white/95 text-slate-800 hover:bg-slate-900 hover:text-white'
                        : 'border-white/20 bg-slate-900/85 text-white hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Slide Selector Strip */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {selectedProject.slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className={`shrink-0 cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                        idx === slideIdx
                          ? isLight
                            ? accentTheme.badgeLight
                            : accentTheme.badgeDark
                          : isLight
                            ? 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                            : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200'
                      }`}
                    >
                      {s.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Structured High-Contrast Metadata Grid */}
              <div className="grid gap-5 md:grid-cols-12">
                {/* Left Column */}
                <div className="space-y-5 md:col-span-7">
                  <div
                    className={`rounded-2xl border p-5 ${
                      isLight
                        ? 'border-slate-200 bg-slate-50/80'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div
                      className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                      style={{ color: accentTheme.accentHex }}
                    >
                      <Target className="h-3.5 w-3.5" />
                      <span>Tujuan Bisnis di Mata Klien</span>
                    </div>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isLight ? 'text-slate-700' : 'text-slate-200'
                      }`}
                    >
                      {selectedProject.businessGoal}
                    </p>

                    <div
                      className={`mt-4 border-t pt-3.5 ${
                        isLight ? 'border-slate-200' : 'border-white/10'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${
                          isLight ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        <Users className="h-3.5 w-3.5" />
                        <span>Target Pasar</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedProject.targetMarket.map((market) => (
                          <span
                            key={market}
                            className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                              isLight
                                ? 'border-slate-200 bg-white text-slate-800'
                                : 'border-white/12 bg-white/[0.05] text-slate-200'
                            }`}
                          >
                            {market}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`rounded-2xl border p-5 ${
                      isLight
                        ? 'border-slate-200 bg-slate-50/80'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <h3
                      className={`font-display text-base font-bold ${
                        isLight ? 'text-slate-900' : 'text-slate-50'
                      }`}
                    >
                      Highlight Fitur Teknis
                    </h3>
                    <ul
                      className={`mt-3 space-y-2.5 text-sm ${
                        isLight ? 'text-slate-700' : 'text-slate-300'
                      }`}
                    >
                      {selectedProject.technicalHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: accentTheme.accentHex }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4 md:col-span-5">
                  {/* Complexity Indicator */}
                  <div
                    className={`rounded-2xl border p-5 ${
                      isLight
                        ? 'border-slate-200 bg-slate-50/80'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[11px] font-semibold tracking-[0.14em] uppercase ${
                          isLight ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        Tingkat Kesulitan
                      </span>
                      <span
                        className="font-mono text-xs font-bold"
                        style={{ color: accentTheme.accentHex }}
                      >
                        {selectedProject.complexity.toUpperCase()}
                      </span>
                    </div>
                    <div className="mt-3 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <span
                          key={level}
                          className={`h-2 flex-1 rounded-full ${
                            level <= COMPLEXITY_BARS[selectedProject.complexity]
                              ? `bg-gradient-to-r ${accentTheme.barClass}`
                              : isLight
                                ? 'bg-slate-200'
                                : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Programming Languages */}
                  <div
                    className={`rounded-2xl border p-5 ${
                      isLight
                        ? 'border-slate-200 bg-slate-50/80'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase ${
                        isLight ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      <Code2
                        className="h-3.5 w-3.5"
                        style={{ color: accentTheme.accentHex }}
                      />
                      <span>Bahasa Pemrograman</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {selectedProject.programmingLanguages.map((lang) => (
                        <span
                          key={lang}
                          className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${
                            isLight ? accentTheme.badgeLight : accentTheme.badgeDark
                          }`}
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div
                    className={`rounded-2xl border p-5 ${
                      isLight
                        ? 'border-slate-200 bg-slate-50/80'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase ${
                        isLight ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Tech Stack &amp; Arsitektur</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-md border px-2.5 py-1 font-mono text-xs font-medium ${
                            isLight
                              ? 'border-slate-200 bg-white text-slate-800'
                              : 'border-white/12 bg-white/[0.05] text-slate-200'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Footer */}
            <div
              className={`flex shrink-0 flex-wrap items-center justify-end gap-3 border-t px-5 py-4 sm:px-7 ${
                isLight
                  ? 'border-slate-200 bg-slate-50/90'
                  : 'border-white/10 bg-[#0D1422]'
              }`}
            >
              <a
                id="project-modal-github-btn"
                href={selectedProject.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  isLight
                    ? 'border-slate-300 bg-white text-slate-800 hover:border-slate-500 hover:bg-slate-100'
                    : 'border-white/15 bg-white/5 text-slate-200 hover:border-white/40 hover:text-white'
                }`}
              >
                <GitHubSvg className="h-4 w-4" />
                <span>Active GitHub Repo</span>
              </a>
              <a
                id="project-modal-live-btn"
                href={selectedProject.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold shadow-sm transition sm:text-sm ${accentTheme.ctaClass}`}
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
