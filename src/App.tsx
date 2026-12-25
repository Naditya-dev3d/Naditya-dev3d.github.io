import { useEffect, useState } from 'react'
import { ArsenalSection } from './components/ArsenalSection'
import { FooterSection } from './components/FooterSection'
import { FreelanceHubModal } from './components/FreelanceHubModal'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ProjectDetailModal } from './components/ProjectDetailModal'
import { ProjectsSection } from './components/ProjectsSection'
import type { PortfolioProject } from './data/projects'

type Theme = 'dark' | 'light'

export function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    const saved = window.localStorage.getItem('naditya-theme')
    return saved === 'light' ? 'light' : 'dark'
  })
  const [isFreelanceHubOpen, setIsFreelanceHubOpen] = useState(false)
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null)

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark', 'light')
    root.classList.add(theme)
    window.localStorage.setItem('naditya-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="relative min-h-screen bg-[#05070E] text-[#F8FAFC] transition-colors duration-300">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenFreelanceHub={() => setIsFreelanceHubOpen(true)}
      />

      <main>
        <HeroSection
          theme={theme}
          onOpenFreelanceHub={() => setIsFreelanceHubOpen(true)}
        />
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
        <ArsenalSection />
      </main>

      <FooterSection onOpenFreelanceHub={() => setIsFreelanceHubOpen(true)} />

      {/* Interactive Modals */}
      <FreelanceHubModal
        isOpen={isFreelanceHubOpen}
        onClose={() => setIsFreelanceHubOpen(false)}
      />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}

export default App
