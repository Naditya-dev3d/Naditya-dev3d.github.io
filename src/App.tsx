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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080B] px-6"
        >
          <div className="w-full max-w-xs text-center">
            <div className="font-mono text-[11px] tracking-[0.28em] text-[#D4AF37] uppercase">
              NADITYA // SPATIAL 3D
            </div>
            <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[#C8D0DC] via-[#D4AF37] to-[#E5C158]"
                animate={{ width: `${displayProgress}%` }}
                transition={{ duration: 0.25 }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              <span>Initializing WebGL Rig</span>
              <span>{displayProgress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function App() {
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
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#07080B] text-[#F8FAFC]">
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
