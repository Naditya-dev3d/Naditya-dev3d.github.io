import React, { useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Expand,
  ExternalLink,
} from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { PORTFOLIO_PROJECTS, type PortfolioProject, type TechBadge } from '../data/projects'

interface ProjectsSectionProps {
  onSelectProject: (project: PortfolioProject) => void
}

const BADGE_TONES: Record<TechBadge['tone'], string> = {
  cyan: 'border-[#00F0FF]/25 bg-[#00F0FF]/10 text-cyan-200',
  violet: 'border-[#7B61FF]/30 bg-[#7B61FF]/12 text-violet-200',
  emerald: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200',
  amber: 'border-amber-400/25 bg-amber-400/10 text-amber-200',
  slate: 'border-white/12 bg-white/5 text-slate-200',
}

interface SpatialProjectCardProps {
  project: PortfolioProject
  onSelect: (project: PortfolioProject) => void
  index: number
}

function SpatialProjectCard({ project, onSelect, index }: SpatialProjectCardProps) {
  const [slideIdx, setSlideIdx] = useState(0)

  // 3D Tilt-Parallax Motion Values
  const rotateXRaw = useMotionValue(0)
  const rotateYRaw = useMotionValue(0)
  const spotlightX = useMotionValue(50)
  const spotlightY = useMotionValue(50)

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24 })
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24 })

  const spotlightBg = useMotionTemplate`radial-gradient(480px circle at ${spotlightX}% ${spotlightY}%, rgba(0, 240, 255, 0.12), transparent 65%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width
    const yPct = (e.clientY - rect.top) / rect.height
    rotateXRaw.set((0.5 - yPct) * 7)
    rotateYRaw.set((xPct - 0.5) * 7)
    spotlightX.set(xPct * 100)
    spotlightY.set(yPct * 100)
  }

  const handleMouseLeave = () => {
    rotateXRaw.set(0)
    rotateYRaw.set(0)
    spotlightX.set(50)
    spotlightY.set(50)
  }

  const isFeatured = Boolean(project.featured)

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{
        perspective: 1100,
      }}
      className={isFeatured ? 'lg:col-span-2' : 'lg:col-span-1'}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`glass-panel glass-panel-hover group relative flex h-full flex-col overflow-hidden rounded-3xl ${
          isFeatured ? 'lg:grid lg:grid-cols-12' : ''
        }`}
      >
        {/* Dynamic Cursor Spotlight Overlay */}
        <motion.div
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Interactive Screenshot Carousel Area */}
        <div
          className={`relative z-10 flex flex-col justify-between bg-[#060913] p-4 sm:p-5 ${
            isFeatured ? 'lg:col-span-7 lg:p-6' : ''
          }`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#05070E]">
            <img
              src={project.screenshots[slideIdx].src}
              alt={project.screenshots[slideIdx].caption}
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />

            {/* Expand Gallery Trigger */}
            <button
              type="button"
              onClick={() => onSelect(project)}
              aria-label={`Expand ${project.title} screenshot gallery`}
              className="absolute top-3 right-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 bg-[#05070E]/80 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-100 backdrop-blur-md transition hover:border-[#00F0FF] hover:text-[#00F0FF]"
            >
              <Expand className="h-3.5 w-3.5" />
              <span>HD Gallery</span>
            </button>

            {/* Carousel Controls */}
            {project.screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx(
                      (prev) =>
                        (prev - 1 + project.screenshots.length) %
                        project.screenshots.length
                    )
                  }
                  aria-label="Previous preview"
                  className="absolute top-1/2 left-2.5 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#05070E]/75 text-white backdrop-blur-md transition hover:border-[#00F0FF] hover:text-[#00F0FF]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev + 1) % project.screenshots.length)
                  }
                  aria-label="Next preview"
                  className="absolute top-1/2 right-2.5 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#05070E]/75 text-white backdrop-blur-md transition hover:border-[#00F0FF] hover:text-[#00F0FF]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            {/* Slide Indicator Dots */}
            <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-[#05070E]/75 px-2.5 py-1 backdrop-blur-md">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`View screenshot ${idx + 1} of ${project.title}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === slideIdx
                      ? 'w-5 bg-[#00F0FF]'
                      : 'w-1.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="mt-3 line-clamp-1 font-mono text-[11px] text-slate-400">
            {project.screenshots[slideIdx].caption}
          </p>
        </div>

        {/* Project Metadata & Controls */}
        <div
          className={`relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6 ${
            isFeatured ? 'lg:col-span-5 lg:border-l lg:border-white/10' : 'border-t border-white/10'
          }`}
        >
          <div>
            {/* Category + Featured Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#00F0FF]">
                {project.category}
              </span>
              {isFeatured && (
                <span className="rounded-full border border-[#7B61FF]/35 bg-[#7B61FF]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-violet-200 uppercase">
                  Flagship 3D Build
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="mt-3 font-display text-2xl font-bold text-[#F8FAFC]">
              {project.title}
            </h3>

            {/* Description */}
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {project.description}
            </p>

            {/* Complexity Meter (1-5 segmented bar) */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#05070E]/65 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Cpu className="h-3.5 w-3.5 text-[#00F0FF]" />
                  COMPLEXITY: <strong className="text-slate-100">{project.complexityLabel}</strong>
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#00F0FF]">
                  {project.complexityScore}/5
                </span>
              </div>
              <div className="mt-2 flex gap-1.5">
                {[1, 2, 3, 4, 5].map((segment) => (
                  <span
                    key={segment}
                    className={`h-1.5 flex-1 rounded-full ${
                      segment <= project.complexityScore
                        ? 'bg-gradient-to-r from-[#00F0FF] to-[#7B61FF]'
                        : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {project.technicalChallenge}
              </p>
            </div>

            {/* Tech Stack Badges */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech.name}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${BADGE_TONES[tech.tone]}`}
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10">
            <a
              id={`project-live-${project.id}`}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#00F0FF] px-4 py-2.5 text-xs font-semibold text-[#05070E] shadow-[0_0_20px_rgba(0,240,255,0.28)] transition hover:bg-[#33f3ff]"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              id={`project-repo-${project.id}`}
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#00F0FF]/40 hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub Repo</span>
            </a>

            <button
              id={`project-details-${project.id}`}
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#7B61FF]/35 bg-[#7B61FF]/10 px-3.5 py-2.5 text-xs font-semibold text-violet-200 transition hover:border-[#7B61FF]/60 hover:bg-[#7B61FF]/20"
            >
              <Expand className="h-3.5 w-3.5" />
              <span>Inspect Details &amp; Gallery</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  )
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Section Header */}
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#00F0FF] uppercase">
            01 // FEATURED LIVE PROJECTS (03)
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Interactive Web Applications Built &amp; Shipped Live.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Every project below is live in production—featuring real-time 3D
            WebGL visuals, custom HTML5 Canvas analytics, and modular game
            logic. Inspect the galleries or launch any live demo directly.
          </p>
        </div>
        <div className="font-mono text-xs text-slate-400">
          Hover cards for 3D spatial tilt • Click Gallery for HD view
        </div>
      </div>

      {/* Asymmetric 3D Spatial Bento Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {PORTFOLIO_PROJECTS.map((project, idx) => (
          <SpatialProjectCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
            index={idx}
          />
        ))}
      </div>
    </section>
  )
}
