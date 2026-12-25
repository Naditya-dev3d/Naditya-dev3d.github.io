import { useState } from 'react'
import { ArsenalSection } from './components/ArsenalSection'
import { FooterSection } from './components/FooterSection'
import { FreelanceHubModal } from './components/FreelanceHubModal'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ProjectDetailModal } from './components/ProjectDetailModal'
import { ProjectsSection } from './components/ProjectsSection'
import type { PortfolioProject } from './data/projects'

export function App() {
  const [isFreelanceHubOpen, setIsFreelanceHubOpen] = useState(false)
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null)

  return (
    <div className="relative min-h-screen bg-[#05070E] text-[#F8FAFC]">
      <Navbar onOpenFreelanceHub={() => setIsFreelanceHubOpen(true)} />

      <main>
        <HeroSection onOpenFreelanceHub={() => setIsFreelanceHubOpen(true)} />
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
