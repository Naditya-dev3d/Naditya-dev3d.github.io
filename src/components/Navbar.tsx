import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react'
import { UI_COPY, useLanguage } from '../i18n'

interface NavbarProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onOpenFreelanceHub: () => void
}

export function Navbar({ theme, onToggleTheme, onOpenFreelanceHub }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { lang, setLang } = useLanguage()
  const t = UI_COPY[lang].nav

  const navLinks = [
    { label: t.overview, href: '#overview' },
    { label: t.projects, href: '#projects' },
    { label: t.arsenal, href: '#arsenal' },
    { label: t.about, href: '#about' },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="glass-panel mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 sm:px-6 sm:py-3"
      >
        {/* Left: Brand Wordmark + Available for Hire Status Dot */}
        <a
          href="#overview"
          className="group flex shrink-0 items-center gap-2 focus:outline-none"
        >
          <div className="flex flex-col">
            <span className="font-display text-xs font-bold tracking-[0.12em] whitespace-nowrap text-[#F8FAFC] sm:text-base sm:tracking-[0.14em]">
              NADITYA <span className="text-[#00F0FF]">//</span> DEV3D
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-wider whitespace-nowrap text-slate-400 sm:text-[10px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t.available}
            </span>
          </div>
        </a>

        {/* Center: Navigation Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-[#00F0FF]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: EN/ID Toggle + Theme Toggle + Freelance Services Pill */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Native EN / ID Segmented Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex h-9 items-center rounded-xl border border-white/15 bg-white/5 p-0.5 font-mono text-[10px] sm:h-10 sm:text-[11px]"
          >
            <button
              id="lang-toggle-en"
              type="button"
              onClick={() => setLang('en')}
              className={`cursor-pointer rounded-lg px-2 py-1 font-semibold transition sm:px-2.5 ${
                lang === 'en'
                  ? 'bg-[#00F0FF] text-[#05070E]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              id="lang-toggle-id"
              type="button"
              onClick={() => setLang('id')}
              className={`cursor-pointer rounded-lg px-2 py-1 font-semibold transition sm:px-2.5 ${
                lang === 'id'
                  ? 'bg-[#00F0FF] text-[#05070E]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              ID
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#00F0FF]/50 hover:text-[#00F0FF] sm:h-10 sm:w-10"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" />
            ) : (
              <Moon className="h-4 w-4 text-sky-600" />
            )}
          </button>

          {/* Primary Highlighted Freelance Services Pill Button */}
          <button
            id="nav-freelance-services-btn"
            type="button"
            onClick={onOpenFreelanceHub}
            className="freelance-pill-border group cursor-pointer rounded-full p-[1.5px] shadow-[0_0_24px_rgba(0,240,255,0.28)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="freelance-pill-inner flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-[#F8FAFC] sm:gap-2 sm:px-5 sm:py-2 sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#00F0FF] transition-transform duration-300 group-hover:rotate-12 sm:h-4 sm:w-4" />
              <span className="hidden xs:inline sm:inline">{t.freelanceServices}</span>
              <span className="xs:hidden sm:hidden">Hire</span>
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-[#00F0FF]/40 hover:text-[#00F0FF] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-auto mt-2 max-w-7xl rounded-2xl p-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-[#00F0FF]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
