import { Sparkles } from 'lucide-react'
import {
  BRANCH_LABELS,
  WAYPOINTS,
  usePortfolioStore,
} from '../../store/usePortfolioStore'

export function Navbar() {
  const currentPos = usePortfolioStore((s) => s.currentPos)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const jumpToPos = usePortfolioStore((s) => s.jumpToPos)
  const setServicesModalOpen = usePortfolioStore((s) => s.setServicesModalOpen)

  const activeWaypoint = WAYPOINTS[currentPos]
  const telemetryLabel = activeBranch
    ? BRANCH_LABELS[activeBranch]
    : `${activeWaypoint.code} — ${activeWaypoint.label.toUpperCase()}`

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label="Spatial Navigation Bar"
        className="hud-glass pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl px-3 py-2 sm:gap-3 sm:px-6 sm:py-3"
      >
        {/* Left: Brand Wordmark + Availability Telemetry */}
        <button
          type="button"
          onClick={() => jumpToPos(0)}
          className="group flex min-w-0 shrink cursor-pointer flex-col text-left focus:outline-none"
        >
          <span className="font-display text-[11px] font-bold tracking-[0.1em] whitespace-nowrap text-[#F8FAFC] sm:text-sm sm:tracking-[0.16em]">
            NADITYA <span className="text-[#D4AF37]">//</span> SPATIAL 3D
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 font-mono text-[8px] tracking-[0.1em] whitespace-nowrap text-slate-400 uppercase sm:text-[10px] sm:tracking-[0.14em]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span>Available • Bali GMT+8</span>
          </span>
        </button>

        {/* Center: Live Architectural Coordinate Telemetry */}
        <div className="hidden items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-1.5 md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
          <span className="font-mono text-[11px] tracking-[0.16em] text-slate-300">
            {telemetryLabel}
          </span>
        </div>

        {/* Right: Always-Active Capsule Pill Button — Freelance Services */}
        <button
          id="nav-freelance-services-btn"
          type="button"
          onClick={() => setServicesModalOpen(true)}
          className="hud-capsule group shrink-0 cursor-pointer rounded-full transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          <span className="hud-capsule-inner flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.04em] whitespace-nowrap text-[#F8FAFC] sm:gap-2 sm:px-5 sm:py-2 sm:text-xs sm:tracking-[0.08em]">
            <Sparkles className="h-3 w-3 text-[#D4AF37] transition-transform duration-300 group-hover:rotate-12 sm:h-3.5 sm:w-3.5" />
            <span>Freelance Services</span>
          </span>
        </button>
      </nav>
    </header>
  )
}
