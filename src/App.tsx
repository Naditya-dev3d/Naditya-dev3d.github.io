import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FreelanceModal } from './components/ui/FreelanceModal'
import { Navbar } from './components/ui/Navbar'
import { ProjectDetailModal } from './components/ui/ProjectDetailModal'
import { WaypointHUD } from './components/ui/WaypointHUD'
import { Experience } from './scene/Experience'
import { usePortfolioStore } from './store/usePortfolioStore'

function LoadingPreloader() {
  const isLoaded = usePortfolioStore((s) => s.isLoaded)
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'
  const [progress, setProgress] = useState(18)

  useEffect(() => {
    if (isLoaded) return
    const interval = window.setInterval(() => {
      setProgress((prev) => (prev < 92 ? prev + 14 : prev))
    }, 120)
    return () => window.clearInterval(interval)
  }, [isLoaded])

  const displayProgress = isLoaded ? 100 : progress

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          id="spatial-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 ${
            isLight ? 'bg-[#F2F7FC]' : 'bg-[#070B12]'
          }`}
        >
          <div className="w-full max-w-xs text-center">
            <div
              className={`font-mono text-[11px] font-semibold tracking-[0.26em] uppercase ${
                isLight ? 'text-sky-700' : 'text-cyan-400'
              }`}
            >
              NADITYA // SPATIAL 3D
            </div>
            <div
              className={`mt-4 h-[3px] w-full overflow-hidden rounded-full ${
                isLight ? 'bg-sky-100' : 'bg-white/10'
              }`}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[#0284C7] via-[#06B6D4] to-[#38BDF8]"
                animate={{ width: `${displayProgress}%` }}
                transition={{ duration: 0.25 }}
              />
            </div>
            <div
              className={`mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase ${
                isLight ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              <span>Initializing 3D Space</span>
              <span>{displayProgress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function App() {
  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const isAutoPlaying = usePortfolioStore((s) => s.isAutoPlaying)
  const autoPlayIntervalSec = usePortfolioStore((s) => s.autoPlayIntervalSec)

  // Sync theme class & HTML lang attribute
  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
    root.lang = lang
  }, [theme, lang])

  // Auto-Play configurable Pos-to-Pos infinite loop + click empty space to stop
  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = window.setInterval(() => {
      const st = usePortfolioStore.getState()
      if (!st.isAutoPlaying || st.activeBranch !== null || st.selectedProject !== null || st.isServicesModalOpen) {
        return
      }
      const nextPos = ((st.currentPos + 1) % 6) as 0 | 1 | 2 | 3 | 4 | 5
      st.jumpToPos(nextPos)
    }, autoPlayIntervalSec * 1000)

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      // Clicking any empty canvas area (outside navbar/buttons/select/modals) immediately stops Auto-Play
      if (target.closest('header, button, a, input, select, [role="dialog"]')) return
      usePortfolioStore.getState().stopAutoPlay()
    }

    const onWheel = () => {
      usePortfolioStore.getState().stopAutoPlay()
    }

    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('wheel', onWheel, { passive: true })

    return () => {
      window.clearInterval(timer)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('wheel', onWheel)
    }
  }, [isAutoPlaying, autoPlayIntervalSec])

  // Global Escape handler: close active modal first, otherwise exit active sub-branch
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const st = usePortfolioStore.getState()
      if (st.selectedProject !== null) {
        st.closeProjectModal()
      } else if (st.isServicesModalOpen) {
        st.setServicesModalOpen(false)
      } else if (st.activeBranch !== null) {
        st.exitBranch()
      } else if (st.isAutoPlaying) {
        st.stopAutoPlay()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div
      className={`relative h-full w-full overflow-hidden transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-[#F2F7FC] text-[#0F172A]'
          : 'bg-[#070B12] text-[#F8FAFC]'
      }`}
    >
      <LoadingPreloader />
      <Experience />
      <Navbar />
      <WaypointHUD />
      <ProjectDetailModal />
      <FreelanceModal />
    </div>
  )
}

export default App
