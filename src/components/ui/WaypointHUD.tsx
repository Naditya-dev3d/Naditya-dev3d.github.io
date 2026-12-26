import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  Compass,
  MoveHorizontal,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react'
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
  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const lookSensitivity = usePortfolioStore((s) => s.lookSensitivity)
  const jumpToPos = usePortfolioStore((s) => s.jumpToPos)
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
    !modalActive &&
    (activeBranch !== null || currentPos === 1 || currentPos === 4)

  const showPos5LoopCue =
    isLoaded && !modalActive && activeBranch === null && currentPos === 5

  // Continuous smooth luminous portal transition veil when returning from Pos 5 -> Pos 0
  const portalVeilOpacity =
    activeBranch === null && scrollProgress > 0.87 && scrollProgress < 0.99
      ? Math.sin(((scrollProgress - 0.87) / 0.12) * Math.PI) * 0.55
      : 0

  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      <div className="hud-vignette pointer-events-none absolute inset-0" />

      {/* Luminous Portal Return Veil (Pos 5 -> Pos 0 Infinite Loop) */}
      {portalVeilOpacity > 0.01 && (
        <div
          aria-hidden="true"
          style={{ opacity: portalVeilOpacity }}
          className={`pointer-events-none fixed inset-0 transition-opacity duration-75 ${
            isLight
              ? 'bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.95)_0%,rgba(186,230,253,0.72)_55%,rgba(56,189,248,0.4)_100%)]'
              : 'bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.55)_0%,rgba(14,165,233,0.28)_50%,rgba(7,11,18,0.85)_100%)]'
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
                className={`font-sans text-[10px] font-semibold tracking-[0.16em] uppercase sm:text-[11px] ${
                  isLight ? 'text-sky-600' : 'text-cyan-400'
                }`}
              >
                {lang === 'id'
                  ? 'NADITYA MAHARDIKA · ARSITEKTUR SPASIAL'
                  : 'NADITYA MAHARDIKA · SPATIAL ARCHITECTURE'}
              </span>
              <h1
                className={`mt-3 max-w-lg font-display text-3xl leading-[1.08] font-medium tracking-[-0.025em] sm:text-4xl lg:text-[3.15rem] ${
                  isLight ? 'text-slate-900' : 'text-slate-50'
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
                  isLight ? 'text-slate-500' : 'text-slate-300'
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
                    isLight ? 'text-slate-400' : 'text-cyan-400'
                  }`}
                >
                  <span
                    className={`h-4 w-px ${
                      isLight ? 'bg-slate-300' : 'bg-cyan-400/50'
                    }`}
                  />
                  <ArrowDown className="-mt-1 h-3.5 w-3.5 stroke-[1.75]" />
                </motion.div>
                <div className="flex flex-col">
                  <span
                    className={`font-sans text-[10px] font-semibold tracking-[0.14em] uppercase ${
                      isLight ? 'text-slate-800' : 'text-slate-200'
                    }`}
                  >
                    {lang === 'id' ? 'SCROLL UNTUK MENJELAJAH' : 'SCROLL TO EXPLORE'}
                  </span>
                  <span
                    className={`mt-0.5 font-mono text-[10px] ${
                      isLight ? 'text-slate-400' : 'text-slate-400'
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

      {/* ACTIVE SUB-BRANCH HUD BANNER & RETURN TO JUNCTION BUTTON */}
      <AnimatePresence>
        {activeBranch !== null && !modalActive && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto absolute top-18 left-1/2 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2 px-3 sm:top-22"
          >
            <button
              id="exit-branch-btn"
              type="button"
              onClick={exitBranch}
              className="hud-glass hud-glass-interactive inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold"
            >
              <ArrowLeft
                className={`h-3.5 w-3.5 ${
                  isLight ? 'text-sky-600' : 'text-cyan-400'
                }`}
              />
              <span>
                {lang === 'id'
                  ? 'Kembali ke Persimpangan'
                  : 'Back to Junction'}
              </span>
              <span
                className={`hidden rounded border px-1.5 py-0.5 text-[10px] sm:inline ${
                  isLight
                    ? 'border-slate-300 text-slate-500'
                    : 'border-white/15 text-slate-400'
                }`}
              >
                ESC
              </span>
            </button>

            <div className="hud-glass hidden items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] uppercase md:inline-flex">
              <Compass
                className={`h-3.5 w-3.5 ${
                  isLight ? 'text-sky-600' : 'text-cyan-400'
                }`}
              />
              <span>{BRANCH_LABELS[activeBranch]}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* POS 02, POS 03 & POS 05 JUNCTION DIRECTION SELECTOR HUD */}
      <AnimatePresence>
        {isLoaded &&
          !modalActive &&
          activeBranch === null &&
          (currentPos === 2 || currentPos === 3 || currentPos === 5) && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto absolute inset-x-0 bottom-16 flex flex-col items-center px-3 sm:bottom-14"
            >
              <div className="hud-glass flex flex-col items-center gap-2 rounded-2xl px-4 py-3 text-center">
                <span
                  className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase ${
                    isLight ? 'text-sky-700' : 'text-cyan-400'
                  }`}
                >
                  {currentPos === 2
                    ? lang === 'id'
                      ? 'POS 02 • Pilih Cabang (90° Kiri / Kanan)'
                      : 'POS 02 • Choose Branch (90° Left / Right)'
                    : currentPos === 3
                      ? lang === 'id'
                        ? 'POS 03 • Pilih Tema Spatial (Kiri / Depan / Kanan)'
                        : 'POS 03 • Choose Spatial Theme (Left / Ahead / Right)'
                      : lang === 'id'
                        ? 'POS 05 • Pilih Tujuan (Tech Stack atau Paket Layanan)'
                        : 'POS 05 • Choose View (Core Tech Stack or Service Packages)'}
                </span>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {currentPos === 2 && (
                    <>
                      <button
                        type="button"
                        onClick={() => usePortfolioStore.getState().enterBranch('pos2-left')}
                        className={`cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                          isLight
                            ? 'border-sky-300 bg-white text-sky-800 hover:bg-sky-600 hover:text-white'
                            : 'border-cyan-500/35 bg-white/[0.04] text-cyan-300 hover:bg-cyan-400 hover:text-slate-950'
                        }`}
                      >
                        ← {lang === 'id' ? 'Kiri 90°: Fintech' : 'Left 90°: Fintech'}
                      </button>
                      <button
                        type="button"
                        onClick={() => usePortfolioStore.getState().enterBranch('pos2-right')}
                        className={`cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                          isLight
                            ? 'border-sky-300 bg-white text-sky-800 hover:bg-sky-600 hover:text-white'
                            : 'border-cyan-500/35 bg-white/[0.04] text-cyan-300 hover:bg-cyan-400 hover:text-slate-950'
                        }`}
                      >
                        {lang === 'id' ? 'Kanan 90°: Scrollytelling' : 'Right 90°: Scrollytelling'} →
                      </button>
                    </>
                  )}
                  {currentPos === 3 && (
                    <>
                      <button
                        type="button"
                        onClick={() => usePortfolioStore.getState().enterBranch('pos3-sanctuary')}
                        className={`cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                          isLight
                            ? 'border-sky-300 bg-white text-sky-800 hover:bg-sky-600 hover:text-white'
                            : 'border-cyan-500/35 bg-white/[0.04] text-cyan-300 hover:bg-cyan-400 hover:text-slate-950'
                        }`}
                      >
                        ← {lang === 'id' ? 'Kiri 90°: Villa' : 'Left 90°: Sanctuary'}
                      </button>
                      <button
                        type="button"
                        onClick={() => usePortfolioStore.getState().enterBranch('pos3-neural')}
                        className={`cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                          isLight
                            ? 'border-sky-300 bg-sky-600 text-white hover:bg-sky-700'
                            : 'border-cyan-400 bg-cyan-400/20 text-cyan-200 hover:bg-cyan-400 hover:text-slate-950'
                        }`}
                      >
                        ↑ {lang === 'id' ? 'Depan: Neural Core' : 'Ahead: Neural Core'}
                      </button>
                      <button
                        type="button"
                        onClick={() => usePortfolioStore.getState().enterBranch('pos3-game')}
                        className={`cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                          isLight
                            ? 'border-sky-300 bg-white text-sky-800 hover:bg-sky-600 hover:text-white'
                            : 'border-cyan-500/35 bg-white/[0.04] text-cyan-300 hover:bg-cyan-400 hover:text-slate-950'
                        }`}
                      >
                        {lang === 'id' ? 'Kanan 90°: Game Apps' : 'Right 90°: Game Apps'} →
                      </button>
                    </>
                  )}
                  {currentPos === 5 && (
                    <>
                      <button
                        id="pos5-choice-tech"
                        type="button"
                        onClick={() => usePortfolioStore.getState().enterBranch('pos5-tech')}
                        className={`cursor-pointer rounded-xl border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                          isLight
                            ? 'border-sky-300 bg-white text-sky-800 hover:bg-sky-600 hover:text-white'
                            : 'border-cyan-500/35 bg-white/[0.04] text-cyan-300 hover:bg-cyan-400 hover:text-slate-950'
                        }`}
                      >
                        ← {lang === 'id' ? 'Core Tech Stack' : 'Core Tech Stack'}
                      </button>
                      <button
                        id="pos5-choice-services"
                        type="button"
                        onClick={() => usePortfolioStore.getState().enterBranch('pos5-services')}
                        className={`cursor-pointer rounded-xl border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                          isLight
                            ? 'border-sky-300 bg-sky-600 text-white hover:bg-sky-700'
                            : 'border-cyan-400 bg-cyan-400/20 text-cyan-200 hover:bg-cyan-400 hover:text-slate-950'
                        }`}
                      >
                        {lang === 'id' ? 'Service Packages' : 'Service Packages'} →
                      </button>
                    </>
                  )}
                </div>
              </div>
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
            className="pointer-events-auto absolute bottom-16 left-1/2 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2 px-3 sm:bottom-6 sm:left-6 sm:translate-x-0"
          >
            <div className="hud-glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] whitespace-nowrap uppercase">
              <MoveHorizontal
                className={`h-3.5 w-3.5 ${
                  isLight ? 'text-sky-600' : 'text-cyan-400'
                }`}
              />
              <span>
                {lang === 'id'
                  ? 'Geser untuk Putar 360°'
                  : 'Drag to Rotate 360°'}
              </span>
            </div>

            {/* Compact Mouse Sensitivity Slider */}
            <div className="hud-glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[10px]">
              <SlidersHorizontal
                className={`h-3 w-3 ${
                  isLight ? 'text-sky-600' : 'text-cyan-400'
                }`}
              />
              <span className={isLight ? 'text-slate-600' : 'text-slate-400'}>
                {lang === 'id' ? 'Sens:' : 'Sens:'}
              </span>
              <input
                id="look-sensitivity-slider"
                type="range"
                min={0.3}
                max={2.5}
                step={0.1}
                value={lookSensitivity}
                onChange={(e) => setLookSensitivity(parseFloat(e.target.value))}
                aria-label="360 degree mouse drag sensitivity"
                className="h-1 w-20 cursor-pointer accent-sky-600"
              />
              <span
                className={`w-7 text-right font-semibold ${
                  isLight ? 'text-sky-700' : 'text-cyan-300'
                }`}
              >
                {lookSensitivity.toFixed(1)}×
              </span>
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
            className="pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 sm:bottom-6 sm:left-6 sm:translate-x-0"
          >
            <div
              className={`hud-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap uppercase ${
                isLight ? 'text-sky-700' : 'text-cyan-300'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>
                {lang === 'id'
                  ? 'Scroll Lanjut → Infinite Loop ke Pos 00'
                  : 'Scroll Down to Infinite Loop → Pos 00'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RIGHT VERTICAL WAYPOINT RAIL (DESKTOP — BOXLESS ARCHITECTURAL TIMELINE) */}
      <aside
        aria-label="Spatial Waypoints"
        className="pointer-events-auto fixed top-1/2 right-7 hidden -translate-y-1/2 flex-col items-end lg:flex xl:right-10"
      >
        <div className="relative flex flex-col gap-5 pr-4">
          {/* Continuous Vertical Hairline Spine */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-2 right-[3.5px] bottom-2 w-px ${
              isLight ? 'bg-slate-300/80' : 'bg-slate-700/70'
            }`}
          />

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
                          : 'text-slate-50'
                        : isLight
                          ? 'text-slate-700 group-hover:text-slate-900'
                          : 'text-slate-400 group-hover:text-slate-200'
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
                          : 'text-slate-500 group-hover:text-cyan-300'
                    }`}
                  >
                    · {lang === 'id' ? wp.labelId : wp.label}
                  </span>
                </div>

                {/* Timeline Node Dot Aligned on Vertical Hairline */}
                <span
                  className={`absolute -right-4 h-2 w-2 rounded-full transition-all ${
                    isActive
                      ? isLight
                        ? 'scale-125 bg-sky-500 ring-4 ring-sky-400/25'
                        : 'scale-125 bg-cyan-400 ring-4 ring-cyan-400/25'
                      : isLight
                        ? 'scale-75 bg-slate-400/80 group-hover:scale-100 group-hover:bg-sky-500'
                        : 'scale-75 bg-slate-600 group-hover:scale-100 group-hover:bg-cyan-400'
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
                isLight ? 'bg-slate-400' : 'bg-slate-600'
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
