import { motion } from 'framer-motion'
import { Mail, MessageCircle, Sparkles } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'

interface FooterSectionProps {
  onOpenFreelanceHub: () => void
}

export function FooterSection({ onOpenFreelanceHub }: FooterSectionProps) {
  return (
    <footer className="relative mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8">
      {/* Freelance Preview CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="glass-panel relative overflow-hidden rounded-3xl border border-[#00F0FF]/25 p-8 sm:p-12"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#00F0FF]/12 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#7B61FF]/14 blur-3xl" />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#00F0FF] uppercase">
              READY TO LAUNCH YOUR NEXT BUILD?
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Have a Custom Website or 3D Project in Mind?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Inspect transparent IDR &amp; USD packages, review the 4-step
              delivery process, or start a direct conversation about your
              project scope.
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              id="footer-open-freelance-hub-btn"
              type="button"
              onClick={onOpenFreelanceHub}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00F0FF] px-6 py-3.5 text-sm font-semibold text-[#05070E] shadow-[0_0_28px_rgba(0,240,255,0.35)] transition hover:bg-[#33f3ff] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Open Freelance Services Hub</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=nadityamahardika089@gmail.com&su=Project%20Inquiry%20-%20Custom%20Website"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-[#00F0FF]/40 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#00F0FF]" />
                <span>Gmail</span>
              </a>
              <a
                href="https://wa.me/6285861522495?text=Hi%20Naditya,%20I%27m%20interested%20in%20your%20web%20development%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://github.com/Naditya-dev3d"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-[#00F0FF]/40 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-slate-300" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Copyright Line */}
      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center font-mono text-xs text-slate-400 sm:flex-row sm:text-left">
        <p>
          © 2026 Naditya Mahardika (Naditya-dev3d) • Built with React, Three.js
          &amp; AI-Accelerated Workflow
        </p>
        <p className="text-slate-500">Bali, Indonesia (GMT+8)</p>
      </div>
    </footer>
  )
}
