import { useEffect, useState } from 'react'
import { AmbientSpace3D } from './components/AmbientSpace3D'
import { ArsenalSection } from './components/ArsenalSection'
import { FooterSection } from './components/FooterSection'
import { FreelanceHubModal } from './components/FreelanceHubModal'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ProjectDetailModal } from './components/ProjectDetailModal'
import { ProjectsSection } from './components/ProjectsSection'
import type { PortfolioProject } from './data/projects'
import { LanguageProvider, type Lang } from './i18n'

type Theme = 'dark' | 'light'

export function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    const saved = window.localStorage.getItem('naditya-theme')
    return saved === 'light' ? 'light' : 'dark'
  })
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.localStorage.getItem('naditya-lang')
    return saved === 'id' ? 'id' : 'en'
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

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('naditya-lang', lang)
  }, [lang])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <LanguageProvider lang={lang} setLang={setLang}>
      <div className="relative min-h-screen bg-[#05070E] text-[#F8FAFC] transition-colors duration-300">
        {/* Scroll-Reactive Floating 3D Elements & Particles Across Entire Page */}
        <AmbientSpace3D theme={theme} />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenFreelanceHub={() => setIsFreelanceHubOpen(true)}
        />

        <main className="relative z-10">
          <HeroSection
            theme={theme}
            onOpenFreelanceHub={() => setIsFreelanceHubOpen(true)}
          />
          <ProjectsSection
            onSelectProject={(project) => setSelectedProject(project)}
          />
          <ArsenalSection />
        </main>

        <div className="relative z-10">
          <FooterSection
            onOpenFreelanceHub={() => setIsFreelanceHubOpen(true)}
          />
        </div>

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
    </LanguageProvider>
  )
}

export default App
