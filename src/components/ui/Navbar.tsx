import { useState } from 'react'
import { Moon, Pause, Play, Sparkles, Sun } from 'lucide-react'
import {
  BRANCH_LABELS,
  WAYPOINTS,
  usePortfolioStore,
} from '../../store/usePortfolioStore'

export function Navbar() {
  const [isHovered, setIsHovered] = useState(false)

  const currentPos = usePortfolioStore((s) => s.currentPos)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const enable360 = usePortfolioStore((s) => s.enable360)
  const isAutoPlaying = usePortfolioStore((s) => s.isAutoPlaying)
  const autoPlayIntervalSec = usePortfolioStore((s) => s.autoPlayIntervalSec)
  const jumpToPos = usePortfolioStore((s) => s.jumpToPos)
  const setServicesModalOpen = usePortfolioStore((s) => s.setServicesModalOpen)
  const toggleTheme = usePortfolioStore((s) => s.toggleTheme)
  const toggleLang = usePortfolioStore((s) => s.toggleLang)
  const toggle360 = usePortfolioStore((s) => s.toggle360)
  const toggleAutoPlay = usePortfolioStore((s) => s.toggleAutoPlay)
  const setAutoPlayIntervalSec = usePortfolioStore(
    (s) => s.setAutoPlayIntervalSec
  )

  const isLight = theme === 'light'
  const activeWaypoint = WAYPOINTS[currentPos]
  const wpLabel = lang === 'id' ? activeWaypoint.labelId : activeWaypoint.label
  const telemetryLabel = activeBranch
    ? BRANCH_LABELS[activeBranch]
    : `${activeWaypoint.code} — ${wpLabel.toUpperCase()}`

  return (
    /* Auto-hiding magnetic hover zone at top of viewport */
    <header
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-2.5 pb-6 sm:px-6 sm:pt-4"
    >
      {/* Subtle magnetic reveal handle visible when navbar is tucked away */}
      <div
        aria-hidden="true"
        className={`pointer-events-none mx-auto mb-1.5 h-1 w-14 rounded-full transition-opacity duration-300 ${
          isHovered ? 'opacity-0' : 'opacity-75'
        } ${isLight ? 'bg-sky-500/60' : 'bg-cyan-400/60'}`}
      />

      <nav
        aria-label="Spatial Navigation Bar"
        className={`hud-glass pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl px-3.5 py-2 transition-all duration-300 ease-out sm:gap-4 sm:px-6 sm:py-2.5 ${
          isHovered
            ? 'translate-y-0 opacity-100'
            : '-translate-y-[128%] opacity-0 sm:-translate-y-[125%]'
        }`}
      >
        {/* Left: Brand Wordmark + Available Indicator */}
        <button
          type="button"
          onClick={() => jumpToPos(0)}
          className="group flex min-w-0 shrink cursor-pointer items-center gap-2.5 text-left focus:outline-none sm:gap-3.5"
        >
          <span
            className={`font-display text-[11px] font-bold tracking-[0.08em] whitespace-nowrap sm:text-[13px] sm:tracking-[0.12em] ${
              isLight ? 'text-slate-900' : 'text-sky-50'
            }`}
          >
            NADITYA{' '}
            <span className={isLight ? 'text-sky-600' : 'text-cyan-400'}>
              //
            </span>{' '}
            <span className="hidden sm:inline">SPATIAL </span>3D
          </span>
          <span
            className={`hidden items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.1em] whitespace-nowrap uppercase sm:inline-flex ${
              isLight ? 'text-cyan-700' : 'text-cyan-300'
            }`}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-500" />
            </span>
            <span>{lang === 'id' ? 'TERSEDIA' : 'AVAILABLE'}</span>
          </span>
        </button>

        {/* Center: Clean Nested Telemetry Pill */}
        <div
          className={`hidden items-center gap-2 rounded-full border px-4 py-1 md:flex ${
            isLight
              ? 'border-sky-200/80 bg-sky-50/80 text-slate-700'
              : 'border-cyan-400/25 bg-white/[0.04] text-sky-100'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isLight ? 'bg-sky-500' : 'bg-cyan-400'
            }`}
          />
          <span className="font-mono text-[10px] font-medium tracking-[0.14em]">
            {telemetryLabel}
          </span>
        </div>

        {/* Right: Ultra-Compact [Play + Interval] + [360°] + [EN/ID] + [Light/Dark] + [Freelance Services] */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Unified Compact Auto-Play + Configurable Interval Selector */}
          <div
            className={`inline-flex h-7 items-center overflow-hidden rounded-full border transition sm:h-7.5 ${
              isAutoPlaying
                ? isLight
                  ? 'border-cyan-500 bg-cyan-500 text-white shadow-sm shadow-cyan-500/30'
                  : 'border-cyan-400 bg-cyan-400 text-slate-950 shadow-sm shadow-cyan-400/30'
                : isLight
                  ? 'border-sky-200 bg-white text-sky-700'
                  : 'border-cyan-400/25 bg-white/[0.04] text-cyan-200'
            }`}
          >
            <button
              id="nav-autoplay-btn"
              type="button"
              onClick={toggleAutoPlay}
              title={
                isAutoPlaying
                  ? lang === 'id'
                    ? 'Hentikan Auto-Play (atau klik area kosong)'
                    : 'Pause Auto-Tour (or click empty space)'
                  : lang === 'id'
                    ? `Putar Tur Otomatis (pindah pos tiap ${autoPlayIntervalSec} detik)`
                    : `Start Auto-Tour (advance every ${autoPlayIntervalSec}s)`
              }
              aria-label={isAutoPlaying ? 'Pause auto tour' : 'Play auto tour'}
              className={`inline-flex h-full cursor-pointer items-center gap-1 px-2 font-mono text-[10px] font-semibold tracking-wider transition sm:px-2.5 ${
                isAutoPlaying
                  ? isLight
                    ? 'hover:bg-cyan-600'
                    : 'hover:bg-cyan-300'
                  : isLight
                    ? 'hover:bg-sky-50'
                    : 'hover:bg-white/[0.08]'
              }`}
            >
              {isAutoPlaying ? (
                <Pause className="h-3 w-3 fill-current" />
              ) : (
                <Play className="h-3 w-3 fill-current" />
              )}
              <span className="hidden sm:inline">
                {isAutoPlaying ? 'PAUSE' : 'PLAY'}
              </span>
            </button>

            <span
              aria-hidden="true"
              className={`h-3.5 w-px ${
                isAutoPlaying
                  ? isLight
                    ? 'bg-white/35'
                    : 'bg-slate-950/25'
                  : isLight
                    ? 'bg-sky-200'
                    : 'bg-cyan-400/25'
              }`}
            />

            <select
              id="nav-autoplay-interval-select"
              value={autoPlayIntervalSec}
              onChange={(e) => setAutoPlayIntervalSec(Number(e.target.value))}
              aria-label={
                lang === 'id'
                  ? 'Atur durasi perpindahan pos (detik)'
                  : 'Set auto-play interval in seconds'
              }
              title={
                lang === 'id'
                  ? 'Durasi pindah antar pos'
                  : 'Seconds per waypoint'
              }
              className={`h-full cursor-pointer bg-transparent pr-1.5 pl-1 font-mono text-[10px] font-semibold focus:outline-none ${
                isAutoPlaying
                  ? isLight
                    ? 'text-white'
                    : 'text-slate-950'
                  : isLight
                    ? 'text-sky-700'
                    : 'text-cyan-200'
              }`}
            >
              {[3, 5, 8, 10, 15].map((sec) => (
                <option
                  key={sec}
                  value={sec}
                  className={isLight ? 'bg-white text-slate-900' : 'bg-slate-900 text-sky-100'}
                >
                  {sec}s
                </option>
              ))}
            </select>
          </div>

          {/* Compact 360° Free-Look Toggle */}
          <button
            id="nav-360-toggle-btn"
            type="button"
            onClick={toggle360}
            title={
              enable360
                ? lang === 'id'
                  ? 'Nonaktifkan Rotasi 360°'
                  : 'Disable 360° Look'
                : lang === 'id'
                  ? 'Aktifkan Rotasi 360°'
                  : 'Enable 360° Look'
            }
            aria-label="Toggle 360 degree camera rotation"
            className={`inline-flex h-7 cursor-pointer items-center justify-center rounded-full border px-2 font-mono text-[10px] font-semibold tracking-wider transition sm:h-7.5 sm:px-2.5 ${
              enable360
                ? isLight
                  ? 'border-sky-500/45 bg-sky-500/10 text-sky-700 hover:bg-sky-500/20'
                  : 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200 hover:bg-cyan-400/25'
                : isLight
                  ? 'border-slate-200 bg-slate-100 text-slate-400 line-through hover:text-slate-600'
                  : 'border-white/10 bg-white/[0.03] text-slate-500 line-through hover:text-slate-300'
            }`}
          >
            360°
          </button>

          {/* Compact Single-Pill Language Toggle (EN <-> ID) */}
          <button
            id="nav-lang-toggle-btn"
            type="button"
            onClick={toggleLang}
            title={
              lang === 'en'
                ? 'Switch to Bahasa Indonesia'
                : 'Switch to English'
            }
            aria-label="Toggle language between English and Indonesian"
            className={`inline-flex h-7 cursor-pointer items-center justify-center rounded-full border px-2 font-mono text-[10px] font-semibold tracking-wider transition sm:h-7.5 sm:px-2.5 ${
              isLight
                ? 'border-sky-200 bg-white text-slate-700 hover:border-sky-500 hover:text-sky-600'
                : 'border-cyan-400/25 bg-white/[0.04] text-cyan-200 hover:border-cyan-400/60 hover:bg-white/[0.08]'
            }`}
          >
            {lang === 'en' ? 'EN' : 'ID'}
          </button>

          {/* Compact Icon-Only Theme Toggle (Light <-> Dark) */}
          <button
            id="nav-theme-toggle-btn"
            type="button"
            onClick={toggleTheme}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition sm:h-7.5 sm:w-7.5 ${
              isLight
                ? 'border-sky-200 bg-white text-slate-700 hover:border-sky-500 hover:text-sky-600'
                : 'border-cyan-400/25 bg-white/[0.04] text-cyan-200 hover:border-cyan-400/60 hover:bg-white/[0.08]'
            }`}
          >
            {isLight ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Luminous Blue-Cyan Capsule Pill: Freelance Services */}
          <button
            id="nav-freelance-services-btn"
            type="button"
            onClick={() => setServicesModalOpen(true)}
            className="hud-capsule group shrink-0 cursor-pointer rounded-full transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="hud-capsule-inner flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-[11px] font-medium whitespace-nowrap sm:px-4 sm:py-1.5 sm:text-xs">
              <Sparkles className="h-3 w-3 text-cyan-300 transition-transform duration-300 group-hover:rotate-12 sm:h-3.5 sm:w-3.5" />
              <span className="hidden sm:inline">
                {lang === 'id' ? 'Layanan Freelance' : 'Freelance Services'}
              </span>
              <span className="sm:hidden">
                {lang === 'id' ? 'Layanan' : 'Services'}
              </span>
            </span>
          </button>
        </div>
      </nav>
    </header>
  )
}
