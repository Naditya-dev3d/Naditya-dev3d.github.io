import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import type { PortfolioProject } from '../data/projects'
import { UI_COPY, useLanguage } from '../i18n'

interface ProjectDetailModalProps {
  project: PortfolioProject | null
  onClose: () => void
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const { lang } = useLanguage()
  const t = UI_COPY[lang].projects

  useEffect(() => {
    setActiveIndex(0)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % project.screenshots.length)
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) =>
            (prev - 1 + project.screenshots.length) % project.screenshots.length
        )
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div
          id="project-detail-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#02040A]/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="glass-panel relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#00F0FF]/25"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#070B16]/95 px-5 py-4 sm:px-7">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#00F0FF] uppercase">
                  {project.category}
                </span>
                <h2
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl"
                >
                  {project.title}
                </h2>
              </div>
              <button
                id="close-project-modal-btn"
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-[#00F0FF]/50 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
              {/* HD Screenshot Viewer */}
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#05070E]">
                  <img
                    src={project.screenshots[activeIndex].src}
                    alt={project.screenshots[activeIndex].caption}
                    className="h-full w-full object-cover object-top"
                  />

                  {project.screenshots.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex(
                            (prev) =>
                              (prev - 1 + project.screenshots.length) %
                              project.screenshots.length
                          )
                        }
                        aria-label="Previous screenshot"
                        className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#05070E]/80 text-white backdrop-blur-md transition hover:border-[#00F0FF] hover:text-[#00F0FF]"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex(
                            (prev) => (prev + 1) % project.screenshots.length
                          )
                        }
                        aria-label="Next screenshot"
                        className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#05070E]/80 text-white backdrop-blur-md transition hover:border-[#00F0FF] hover:text-[#00F0FF]"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}

                  <div className="absolute right-3 bottom-3 rounded-lg border border-white/15 bg-[#05070E]/80 px-3 py-1 font-mono text-xs text-slate-200 backdrop-blur-md">
                    {activeIndex + 1} / {project.screenshots.length}
                  </div>
                </div>

                <p className="font-mono text-xs text-slate-400">
                  {project.screenshots[activeIndex].caption}
                </p>

                {/* Thumbnail Strip */}
                {project.screenshots.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {project.screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`relative aspect-[16/10] w-28 shrink-0 cursor-pointer overflow-hidden rounded-xl border transition sm:w-36 ${
                          idx === activeIndex
                            ? 'border-[#00F0FF] ring-2 ring-[#00F0FF]/35'
                            : 'border-white/10 opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.caption}
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Description + Complexity */}
              <div className="grid gap-5 md:grid-cols-12">
                <div className="space-y-4 md:col-span-7">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                      {t.modalOverview}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {project.longDescription}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                      {t.modalFeatures}
                    </h3>
                    <ul className="mt-2 space-y-2 text-sm text-slate-300">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 md:col-span-5">
                  {/* Complexity Meter */}
                  <div className="rounded-2xl border border-white/10 bg-[#0B101E]/90 p-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                        <Cpu className="h-3.5 w-3.5 text-[#00F0FF]" />
                        {t.complexity}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#00F0FF]">
                        {project.complexityLabel} ({project.complexityScore}/5)
                      </span>
                    </div>
                    <div className="mt-2.5 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <span
                          key={bar}
                          className={`h-2 flex-1 rounded-full ${
                            bar <= project.complexityScore
                              ? 'bg-gradient-to-r from-[#00F0FF] to-[#7B61FF]'
                              : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-300">
                      <strong className="text-slate-100">{t.modalChallenge}</strong>{' '}
                      {project.technicalChallenge}
                    </p>
                  </div>

                  {/* Architecture Notes */}
                  <div className="rounded-2xl border border-white/10 bg-[#0B101E]/90 p-4">
                    <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                      <Layers className="h-3.5 w-3.5 text-[#7B61FF]" />
                      {t.modalArchitecture}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {project.architectureNotes}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="rounded-2xl border border-white/10 bg-[#0B101E]/90 p-4">
                    <div className="font-mono text-xs text-slate-400">
                      {t.modalTechStack}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech.name}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-white/10 bg-[#070B16]/95 px-5 py-4 sm:px-7">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#00F0FF]/40 hover:text-white sm:text-sm"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{t.githubRepo}</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#00F0FF] px-5 py-2.5 text-xs font-semibold text-[#05070E] shadow-[0_0_20px_rgba(0,240,255,0.3)] transition hover:bg-[#33f3ff] sm:text-sm"
              >
                <span>{t.liveDemo}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
