import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, Compass, MoveHorizontal, RotateCcw } from 'lucide-react'
import {
  BRANCH_LABELS,
  WAYPOINTS,
  usePortfolioStore,
} from '../../store/usePortfolioStore'

export function WaypointHUD() {
  const scrollProgress = usePortfolioStore((s) => s.scrollProgress)
  const currentPos = usePortfolioStore((s) => s.currentPos)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const selectedProject = usePortfolioStore((s) => s.selectedProject)
  const isServicesModalOpen = usePortfolioStore((s) => s.isServicesModalOpen)
  const isLoaded = usePortfolioStore((s) => s.isLoaded)
  const jumpToPos = usePortfolioStore((s) => s.jumpToPos)
  const exitBranch = usePortfolioStore((s) => s.exitBranch)

  const modalActive = selectedProject !== null || isServicesModalOpen
  const showHeroOverlay =
    isLoaded &&
    !modalActive &&
    activeBranch === null &&
    currentPos === 0 &&
    (scrollProgress < 0.06 || scrollProgress > 0.94)

  const showGalleryHint =
    isLoaded && !modalActive && (activeBranch !== null || currentPos === 1)

  const showPos5LoopCue =
    isLoaded && !modalActive && activeBranch === null && currentPos === 5

  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      {/* Subtle architectural edge vignette */}
      <div className="hud-vignette pointer-events-none absolute inset-0" />

      {/* POS 00 — EDITORIAL HERO OVERLAY */}
      <AnimatePresence>
        {showHeroOverlay && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none absolute inset-x-0 bottom-24 flex flex-col items-center px-4 text-center sm:bottom-20"
          >
            <span className="font-mono text-[10px] tracking-[0.26em] text-[#D4AF37] uppercase sm:text-xs">
              NADITYA MAHARDIKA • INTERACTIVE 3D SPATIAL ARCHITECTURE
            </span>
            <h1 className="mt-3 max-w-3xl font-display text-3xl leading-[1.06] font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              Precision Web Engineering in Living 3D Space.
            </h1>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              General Landing Pages, PBR Interactive 3D Websites, and Living
              Spatial Web Applications — engineered at 60 FPS from Bali, Indonesia.
            </p>

            {/* Animated Scroll to Explore Cue */}
            <div className="mt-7 flex flex-col items-center gap-2">
              <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400 uppercase">
                Scroll to Explore
              </span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#D4AF37]"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACTIVE SUB-BRANCH HUD BANNER & RETURN TO JUNCTION BUTTON */}
      <AnimatePresence>
        {activeBranch !== null && !modalActive && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto absolute top-20 left-1/2 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2.5 px-3 sm:top-24"
          >
            <button
              id="exit-branch-btn"
              type="button"
              onClick={exitBranch}
              className="hud-glass hud-glass-interactive inline-flex cursor-pointer items-center gap-2 rounded-full border-[#D4AF37]/45 px-4 py-2 font-mono text-xs font-semibold text-[#F8FAFC]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Kembali ke Persimpangan</span>
              <span className="hidden rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-slate-400 sm:inline">
                ESC
              </span>
            </button>

            <div className="hud-glass hidden items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] text-slate-300 uppercase md:inline-flex">
              <Compass className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{BRANCH_LABELS[activeBranch]}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 360° GALLERY DRAG HINT */}
      <AnimatePresence>
        {showGalleryHint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 sm:bottom-8 sm:left-6 sm:translate-x-0"
          >
            <div className="hud-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap text-slate-300 uppercase">
              <MoveHorizontal className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Drag to Look 360° • Click Any Frame to Inspect</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* POS 05 INFINITE LOOP CUE */}
      <AnimatePresence>
        {showPos5LoopCue && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 sm:bottom-8 sm:left-6 sm:translate-x-0"
          >
            <div className="hud-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap text-[#E5C158] uppercase">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Scroll Down to Infinite Loop → Pos 00</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RIGHT VERTICAL WAYPOINT RAIL (DESKTOP) */}
      <aside
        aria-label="Spatial Waypoints"
        className="pointer-events-auto fixed top-1/2 right-5 hidden -translate-y-1/2 flex-col items-end gap-2 lg:flex"
      >
        <div className="hud-glass flex flex-col gap-1 rounded-2xl p-2">
          {WAYPOINTS.map((wp) => {
            const isActive = currentPos === wp.pos && activeBranch === null
            return (
              <button
                key={wp.pos}
                id={`waypoint-btn-${wp.pos}`}
                type="button"
                onClick={() => jumpToPos(wp.pos)}
                className={`group flex cursor-pointer items-center justify-end gap-2.5 rounded-xl px-3 py-2 text-right transition ${
                  isActive
                    ? 'bg-white/[0.08] text-[#F8FAFC]'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                }`}
              >
                <div className="flex flex-col">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                    {wp.code}
                  </span>
                  <span className="text-[11px] font-medium">{wp.label}</span>
                </div>
                <span
                  className={`h-2 w-2 rounded-full transition-all ${
                    isActive
                      ? 'scale-125 bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.8)]'
                      : 'bg-slate-600 group-hover:bg-slate-400'
                  }`}
                />
              </button>
            )
          })}

          {/* Live Scroll Progress Telemetry */}
          <div className="mt-1 border-t border-white/10 px-2 pt-2 text-right font-mono text-[10px] text-slate-400">
            t = {scrollProgress.toFixed(2)}
          </div>
        </div>
      </aside>

      {/* BOTTOM COMPACT WAYPOINT BAR (MOBILE & TABLET) */}
      <div className="pointer-events-auto fixed inset-x-3 bottom-3 flex justify-center lg:hidden">
        <div className="hud-glass flex items-center gap-1 rounded-2xl p-1.5">
          {WAYPOINTS.map((wp) => {
            const isActive = currentPos === wp.pos && activeBranch === null
            return (
              <button
                key={wp.pos}
                id={`mobile-waypoint-btn-${wp.pos}`}
                type="button"
                onClick={() => jumpToPos(wp.pos)}
                aria-label={`${wp.code} ${wp.label}`}
                className={`cursor-pointer rounded-xl px-2.5 py-1.5 font-mono text-[10px] font-semibold transition ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#07080B]'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                0{wp.pos}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
