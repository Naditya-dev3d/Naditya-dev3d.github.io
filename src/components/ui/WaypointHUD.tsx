import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  MoveHorizontal,
  SlidersHorizontal,
} from 'lucide-react'
import {
  WAYPOINTS,
  usePortfolioStore,
} from '../../store/usePortfolioStore'

export function WaypointHUD() {
  const railTrackRef = useRef<HTMLDivElement>(null)
  const [isScrubbingRail, setIsScrubbingRail] = useState(false)

  const scrollProgress = usePortfolioStore((s) => s.scrollProgress)
  const currentPos = usePortfolioStore((s) => s.currentPos)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const selectedProject = usePortfolioStore((s) => s.selectedProject)
  const isServicesModalOpen = usePortfolioStore((s) => s.isServicesModalOpen)
  const isLoaded = usePortfolioStore((s) => s.isLoaded)
  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const lookSensitivity = usePortfolioStore((s) => s.lookSensitivity)
  const enable360 = usePortfolioStore((s) => s.enable360)
  const jumpToPos = usePortfolioStore((s) => s.jumpToPos)
  const scrubToProgress = usePortfolioStore((s) => s.scrubToProgress)
  const exitBranch = usePortfolioStore((s) => s.exitBranch)
  const setLookSensitivity = usePortfolioStore((s) => s.setLookSensitivity)

  const isLight = theme === 'light'
  const modalActive = selectedProject !== null || isServicesModalOpen

  // Continuous Hero departure factor (0 at Pos 0 -> 1 as visitor scrolls toward Pos 1)
  const distFromHero = Math.min(scrollProgress, 1 - scrollProgress)
  const heroDepart = Math.max(0, Math.min(1, (distFromHero - 0.008) / 0.1))
  const heroOpacity = 1 - heroDepart
  const heroSplitX = heroDepart * 420 // Parts text cleanly left & right so camera flies through!

  const showHeroOverlay =
    isLoaded && !modalActive && activeBranch === null && distFromHero < 0.12

  const showGalleryControls =
    isLoaded &&
    enable360 &&
    !modalActive &&
    (activeBranch !== null || currentPos === 1 || currentPos === 4)

  // Continuous smooth luminous portal transition veil when returning from Pos 5 -> Pos 0
  const portalVeilOpacity =
    activeBranch === null && scrollProgress > 0.87 && scrollProgress < 0.99
      ? Math.sin(((scrollProgress - 0.87) / 0.12) * Math.PI) * 0.55
      : 0

  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      <div className="hud-vignette pointer-events-none absolute inset-0" />

      {/* Luminous Sky-Cyan Portal Return Veil (Pos 5 -> Pos 0 Infinite Loop) */}
      {portalVeilOpacity > 0.01 && (
        <div
          aria-hidden="true"
          style={{ opacity: portalVeilOpacity }}
          className={`pointer-events-none fixed inset-0 transition-opacity duration-75 ${
            isLight
              ? 'bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.96)_0%,rgba(186,230,253,0.72)_55%,rgba(6,182,212,0.34)_100%)]'
              : 'bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.52)_0%,rgba(2,132,199,0.28)_50%,rgba(6,13,26,0.88)_100%)]'
          }`}
        />
      )}

      {/* POS 00 — LEFT-ALIGNED ARCHITECTURAL EDITORIAL HERO (PARTS CLEANLY ON SCROLL) */}
      <AnimatePresence>
        {showHeroOverlay && (
          <div
            style={{ opacity: heroOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-20 flex flex-col items-start px-6 text-left transition-opacity duration-100 md:inset-x-auto md:top-1/2 md:bottom-auto md:left-12 md:-translate-y-1/2 md:px-0 lg:left-24"
          >
            {/* Eyebrow & Main Architectural Headline */}
            <div
              style={{
                transform: `translate3d(${-heroSplitX}px, 0, 0)`,
              }}
              className="will-change-transform"
            >
              <span
                className={`font-sans text-[10px] font-semibold tracking-[0.18em] uppercase sm:text-[11px] ${
                  isLight ? 'text-sky-600' : 'text-cyan-400'
                }`}
              >
                {lang === 'id'
                  ? 'NADITYA MAHARDIKA · STUDIO SPASIAL 3D'
                  : 'NADITYA MAHARDIKA · SPATIAL 3D STUDIO'}
              </span>
              <h1
                className={`mt-3 max-w-lg font-display text-3xl leading-[1.08] font-medium tracking-[-0.025em] sm:text-4xl lg:text-[3.15rem] ${
                  isLight ? 'text-slate-900' : 'text-sky-50'
                }`}
              >
                {lang === 'id' ? (
                  <>
                    Rekayasa Web Presisi
                    <br />
                    dalam Ruang 3D.
                  </>
                ) : (
                  <>
                    Precision Web Engineering
                    <br />
                    in Living 3D Space.
                  </>
                )}
              </h1>
            </div>

            {/* Subtitle & Hairline Vertical Scroll Cue */}
            <div
              style={{
                transform: `translate3d(${-heroSplitX * 0.65}px, 0, 0)`,
              }}
              className="mt-4 flex flex-col items-start will-change-transform"
            >
              <p
                className={`max-w-md text-xs leading-relaxed sm:text-[14px] ${
                  isLight ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {lang === 'id'
                  ? 'Landing Page Umum, Website 3D Interaktif PBR, dan Aplikasi Web Spasial — direkayasa mulus 60 FPS dari Bali, Indonesia.'
                  : 'General Landing Pages, PBR Interactive 3D Websites, and Living Spatial Web Applications — engineered at 60 FPS from Bali, Indonesia.'}
              </p>

              <div className="mt-7 flex items-center gap-3">
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
                  className={`flex flex-col items-center ${
                    isLight ? 'text-sky-600' : 'text-cyan-400'
                  }`}
                >
                  <span
                    className={`h-4 w-px ${
                      isLight ? 'bg-sky-500/50' : 'bg-cyan-400/50'
                    }`}
                  />
                  <ArrowDown className="-mt-1 h-3.5 w-3.5 stroke-[1.75]" />
                </motion.div>
                <div className="flex flex-col">
                  <span
                    className={`font-sans text-[10px] font-semibold tracking-[0.14em] uppercase ${
                      isLight ? 'text-slate-900' : 'text-sky-50'
                    }`}
                  >
                    {lang === 'id' ? 'SCROLL UNTUK MENJELAJAH' : 'SCROLL TO EXPLORE'}
                  </span>
                  <span
                    className={`mt-0.5 font-mono text-[10px] ${
                      isLight ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    00 / 05
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* ACTIVE SUB-BRANCH COMPACT RETURN PILL (SPACE TO EXIT) */}
      <AnimatePresence>
        {activeBranch !== null && !modalActive && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute top-16 left-1/2 flex -translate-x-1/2 items-center gap-1.5 px-2 sm:top-20"
          >
            <button
              id="exit-branch-btn"
              type="button"
              onClick={exitBranch}
              className="hud-glass hud-glass-interactive inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold"
            >
              <ArrowLeft
                className={`h-3 w-3 ${
                  isLight ? 'text-sky-600' : 'text-cyan-400'
                }`}
              />
              <span>
                {lang === 'id' ? 'Kembali' : 'Back to Junction'}
              </span>
              <span
                className={`hidden rounded border px-1 py-0.5 text-[9px] sm:inline ${
                  isLight
                    ? 'border-slate-300 text-slate-500'
                    : 'border-white/15 text-slate-400'
                }`}
              >
                SPACE
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 360° GALLERY DRAG HINT + MOUSE SENSITIVITY SLIDER */}
      <AnimatePresence>
        {showGalleryControls && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-auto absolute bottom-16 left-1/2 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2 px-3 sm:bottom-5 sm:left-6 sm:translate-x-0"
          >
            <div className="hud-glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.08em] whitespace-nowrap uppercase">
              <MoveHorizontal
                className={`h-3 w-3 ${
                  isLight ? 'text-sky-600' : 'text-cyan-400'
                }`}
              />
              <span>
                {lang === 'id'
                  ? 'Geser 360°'
                  : 'Drag 360°'}
              </span>
            </div>

            {/* Compact Mouse Sensitivity Slider */}
            <div className="hud-glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px]">
              <SlidersHorizontal
                className={`h-3 w-3 ${
                  isLight ? 'text-sky-600' : 'text-cyan-400'
                }`}
              />
              <input
                id="look-sensitivity-slider"
                type="range"
                min={0.3}
                max={2.5}
                step={0.1}
                value={lookSensitivity}
                onChange={(e) => setLookSensitivity(parseFloat(e.target.value))}
                aria-label="360 degree mouse drag sensitivity"
                className="h-1 w-18 cursor-pointer accent-sky-600"
              />
              <span
                className={`w-6 text-right font-semibold ${
                  isLight ? 'text-sky-700' : 'text-cyan-300'
                }`}
              >
                {lookSensitivity.toFixed(1)}×
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RIGHT VERTICAL WAYPOINT RAIL (DESKTOP — DRAGGABLE BLUE SCRUBBER TIMELINE) */}
      <aside
        aria-label="Spatial Waypoints"
        className="pointer-events-auto fixed top-1/2 right-7 hidden -translate-y-1/2 flex-col items-end select-none lg:flex xl:right-10"
      >
        <div className="relative flex flex-col gap-5 pr-6">
          {/* Interactive Draggable Track + Glowing Blue Scrubber Dot */}
          {(() => {
            const clampedRatio = Math.max(
              0,
              Math.min(1, scrollProgress / (5 / 6))
            )

            const updateFromClientY = (clientY: number) => {
              const el = railTrackRef.current
              if (!el) return
              const rect = el.getBoundingClientRect()
              if (rect.height <= 0) return
              const ratio = Math.max(
                0,
                Math.min(1, (clientY - rect.top) / rect.height)
              )
              scrubToProgress(ratio * (5 / 6))
            }

            return (
              <div
                ref={railTrackRef}
                role="slider"
                aria-label={
                  lang === 'id'
                    ? 'Geser indikator biru untuk berpindah antar pos'
                    : 'Drag blue indicator to navigate between waypoints'
                }
                aria-valuemin={0}
                aria-valuemax={5}
                aria-valuenow={currentPos}
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.currentTarget.setPointerCapture(e.pointerId)
                  setIsScrubbingRail(true)
                  updateFromClientY(e.clientY)
                }}
                onPointerMove={(e) => {
                  if (!isScrubbingRail) return
                  e.stopPropagation()
                  updateFromClientY(e.clientY)
                }}
                onPointerUp={(e) => {
                  if (!isScrubbingRail) return
                  e.stopPropagation()
                  setIsScrubbingRail(false)
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId)
                  }
                }}
                onPointerCancel={() => setIsScrubbingRail(false)}
                title={
                  lang === 'id'
                    ? 'Tahan & geser bulatan biru untuk berjalan antar pos'
                    : 'Drag the blue dot up/down to scrub through waypoints'
                }
                className={`absolute top-2 right-0 bottom-9 z-20 w-6 touch-none ${
                  isScrubbingRail ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              >
                {/* Continuous Vertical Hairline Spine */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 rounded-full ${
                    isLight ? 'bg-sky-200/90' : 'bg-cyan-400/20'
                  }`}
                />

                {/* Active Blue-Cyan Progress Fill */}
                <span
                  aria-hidden="true"
                  style={{ height: `${clampedRatio * 100}%` }}
                  className={`pointer-events-none absolute top-0 left-1/2 w-[2px] -translate-x-1/2 rounded-full ${
                    isLight
                      ? 'bg-gradient-to-b from-blue-600 to-cyan-500'
                      : 'bg-gradient-to-b from-sky-400 to-cyan-300'
                  }`}
                />

                {/* Draggable Glowing Blue Dot Thumb */}
                <span
                  id="waypoint-rail-scrubber-dot"
                  style={{ top: `${clampedRatio * 100}%` }}
                  className={`pointer-events-none absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 shadow-md transition-transform ${
                    isScrubbingRail ? 'scale-125' : 'scale-100 hover:scale-115'
                  } ${
                    isLight
                      ? 'border-white bg-sky-600 ring-4 ring-sky-500/30 shadow-sky-600/40'
                      : 'border-slate-950 bg-cyan-400 ring-4 ring-cyan-400/30 shadow-cyan-400/40'
                  }`}
                />
              </div>
            )
          })()}

          {WAYPOINTS.map((wp) => {
            const isActive = currentPos === wp.pos && activeBranch === null
            return (
              <button
                key={wp.pos}
                id={`waypoint-btn-${wp.pos}`}
                type="button"
                onClick={() => jumpToPos(wp.pos)}
                className="group relative flex cursor-pointer items-center justify-end text-right focus:outline-none"
              >
                <div className="flex flex-col leading-tight">
                  <span
                    className={`font-sans text-[10px] font-bold tracking-[0.06em] uppercase transition-colors ${
                      isActive
                        ? isLight
                          ? 'text-slate-900'
                          : 'text-sky-50'
                        : isLight
                          ? 'text-slate-500 group-hover:text-slate-900'
                          : 'text-slate-400 group-hover:text-sky-100'
                    }`}
                  >
                    {wp.code}
                  </span>
                  <span
                    className={`mt-0.5 font-mono text-[9px] tracking-[0.08em] uppercase transition-colors ${
                      isActive
                        ? isLight
                          ? 'text-sky-600'
                          : 'text-cyan-400'
                        : isLight
                          ? 'text-slate-400 group-hover:text-sky-600'
                          : 'text-slate-500 group-hover:text-cyan-400'
                    }`}
                  >
                    · {lang === 'id' ? wp.labelId : wp.label}
                  </span>
                </div>

                {/* Subtle Static Waypoint Tick on Track */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-4 h-1.5 w-1.5 rounded-full transition-opacity ${
                    isActive
                      ? 'opacity-0'
                      : isLight
                        ? 'bg-sky-300/80 group-hover:bg-sky-500'
                        : 'bg-slate-600 group-hover:bg-cyan-400'
                  }`}
                />
              </button>
            )
          })}

          {/* Telemetry Footer Aligned with Hairline */}
          <div
            className={`relative mt-1 flex items-center justify-end gap-2 font-mono text-[10px] ${
              isLight ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            <span>t = {scrollProgress.toFixed(2)}</span>
            <span
              className={`absolute -right-4 h-px w-2 ${
                isLight ? 'bg-sky-300' : 'bg-slate-600'
              }`}
            />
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
                    ? isLight
                      ? 'bg-sky-600 text-white'
                      : 'bg-cyan-400 text-slate-950'
                    : isLight
                      ? 'text-slate-600 hover:bg-sky-50'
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
