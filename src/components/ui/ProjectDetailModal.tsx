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
import type { ComplexityLevel } from '../../data/projects'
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

export function ProjectDetailModal() {
  const selectedProject = usePortfolioStore((s) => s.selectedProject)
  const selectedSlideIndex = usePortfolioStore((s) => s.selectedSlideIndex)
  const closeProjectModal = usePortfolioStore((s) => s.closeProjectModal)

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
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedProject])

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
            className="absolute inset-0 bg-[#040508]/85 backdrop-blur-md"
          />

          {/* Uniform High-Precision Modal */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="hud-glass relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-[#090B10]/95 px-5 py-4 sm:px-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#D4AF37] uppercase">
                  <span>{selectedProject.categoryModel}</span>
                  {selectedProject.branchLabel && (
                    <span className="text-slate-500">
                      • {selectedProject.branchLabel}
                    </span>
                  )}
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl"
                >
                  {selectedProject.title}
                </h2>
              </div>

              <button
                id="close-project-modal-btn"
                type="button"
                onClick={closeProjectModal}
                aria-label="Close project detail modal"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-[#D4AF37]/50 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="hud-scroll flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
              {/* Visual Preview Stage (Large Screenshot / Placeholder Ready-to-Swap Area) */}
              <div className="space-y-3">
                <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0F131C] via-[#0A0D14] to-[#12100C] p-5 sm:p-7">
                  {selectedProject.slides[slideIdx]?.screenshotUrl ? (
                    <img
                      src={selectedProject.slides[slideIdx].screenshotUrl}
                      alt={selectedProject.slides[slideIdx].title}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  ) : (
                    <>
                      {/* Subtle Architectural Grid Backdrop */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, rgba(226,232,240,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.12) 1px, transparent 1px)',
                          backgroundSize: '40px 40px',
                        }}
                      />

                      <div className="relative z-10 flex items-center justify-between font-mono text-xs">
                        <span className="rounded-md border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-2.5 py-1 text-[#E5C158]">
                          {selectedProject.slides[slideIdx]?.code} • VISUAL PREVIEW SLOT
                        </span>
                        <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-slate-300">
                          {selectedProject.slides[slideIdx]?.metricLabel}
                        </span>
                      </div>

                      <div className="relative z-10 my-auto max-w-2xl py-4">
                        <div className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">
                          {selectedProject.categoryModel}
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                          {selectedProject.slides[slideIdx]?.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-300">
                          {selectedProject.slides[slideIdx]?.subtitle}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-slate-400">
                          {selectedProject.themeSummary}
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-slate-400">
                        <span>
                          Slide {slideIdx + 1} / {selectedProject.slides.length}
                        </span>
                        <span>Ready for High-Res Screenshot Replacement</span>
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
                    className="absolute top-1/2 left-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#07080B]/80 text-white backdrop-blur-md transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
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
                    className="absolute top-1/2 right-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#07080B]/80 text-white backdrop-blur-md transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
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
                      className={`shrink-0 cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-[11px] transition ${
                        idx === slideIdx
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C158]'
                          : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200'
                      }`}
                    >
                      {s.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Structured Uniform Metadata Grid */}
              <div className="grid gap-5 md:grid-cols-12">
                {/* Left Column: Business Goal + Technical Highlights */}
                <div className="space-y-5 md:col-span-7">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#D4AF37] uppercase">
                      <Target className="h-3.5 w-3.5" />
                      <span>Tujuan Bisnis di Mata Klien</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                      {selectedProject.businessGoal}
                    </p>

                    <div className="mt-4 border-t border-white/10 pt-3.5">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                        <Users className="h-3.5 w-3.5 text-slate-300" />
                        <span>Target Pasar</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedProject.targetMarket.map((market) => (
                          <span
                            key={market}
                            className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-200"
                          >
                            {market}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                      Highlight Fitur Teknis
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                      {selectedProject.technicalHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column: Complexity + Languages + Tech Stack */}
                <div className="space-y-4 md:col-span-5">
                  {/* Complexity Indicator */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                        Tingkat Kesulitan
                      </span>
                      <span className="font-mono text-xs font-bold text-[#E5C158]">
                        {selectedProject.complexity.toUpperCase()}
                      </span>
                    </div>
                    <div className="mt-3 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <span
                          key={level}
                          className={`h-2 flex-1 rounded-full ${
                            level <= COMPLEXITY_BARS[selectedProject.complexity]
                              ? 'bg-gradient-to-r from-[#C8D0DC] to-[#D4AF37]'
                              : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Programming Languages */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                      <Code2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>Bahasa Pemrograman</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {selectedProject.programmingLanguages.map((lang) => (
                        <span
                          key={lang}
                          className="rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 font-mono text-xs text-[#E5C158]"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                      <Layers className="h-3.5 w-3.5 text-slate-300" />
                      <span>Tech Stack &amp; Arsitektur</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Footer: Live Demo & Active GitHub Repo */}
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-white/10 bg-[#090B10]/95 px-5 py-4 sm:px-7">
              <a
                id="project-modal-github-btn"
                href={selectedProject.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#D4AF37]/50 hover:text-white sm:text-sm"
              >
                <GitHubSvg className="h-4 w-4" />
                <span>Active GitHub Repo</span>
              </a>
              <a
                id="project-modal-live-btn"
                href={selectedProject.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#07080B] transition hover:bg-[#E5C158] sm:text-sm"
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
