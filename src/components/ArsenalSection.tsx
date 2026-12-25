import { motion } from 'framer-motion'
import {
  Bot,
  Boxes,
  Clock,
  Globe2,
  MapPin,
  Server,
  Sparkles,
} from 'lucide-react'

const FRONTEND_3D_SKILLS = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Three.js',
  'React Three Fiber',
  'GSAP',
  'Framer Motion',
  'WebGL',
]

const FULLSTACK_SKILLS = [
  'Node.js',
  'REST APIs',
  'Modern Databases',
  'Responsive Mobile-First',
  'Git & GitHub Actions',
  'GitHub Pages',
  'Vercel Deployment',
]

export function ArsenalSection() {
  return (
    <section
      id="arsenal"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Section Header */}
      <div className="mb-12 max-w-2xl">
        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#00F0FF] uppercase">
          02 // TECHNICAL ARSENAL &amp; WORKFLOW
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          How I Engineer Interactive &amp; Scalable Web Experiences.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Combining real-time 3D graphics, clean full-stack architecture, and an
          AI-accelerated engineering workflow to deliver custom websites faster
          with zero template lock-in.
        </p>
      </div>

      {/* 3D-Styled Bento Grid */}
      <div className="grid gap-5 md:grid-cols-12">
        {/* Card 1: Frontend & Interactive 3D */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6 md:col-span-7 sm:p-7"
        >
          <div>
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF]">
              <Boxes className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
              Frontend &amp; Interactive 3D
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Procedural WebGL scenes, physically-based materials, smooth 60 FPS
              micro-interactions, and responsive spatial interfaces engineered
              for both desktop and mobile GPUs.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {FRONTEND_3D_SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-[#00F0FF]/20 bg-[#00F0FF]/8 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Card 2: Full-Stack & Architecture */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6 md:col-span-5 sm:p-7"
        >
          <div>
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#7B61FF]/35 bg-[#7B61FF]/12 text-[#7B61FF]">
              <Server className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
              Full-Stack &amp; Architecture
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Clean modular codebases, automated CI/CD pipelines, fast static
              and API-driven deployments, and reliable data workflows.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {FULLSTACK_SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-[#7B61FF]/25 bg-[#7B61FF]/10 px-3 py-1.5 font-mono text-xs font-medium text-violet-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Card 3: AI-Integrated Engineering Workflow */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="glass-panel glass-panel-hover rounded-3xl p-6 md:col-span-7 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#00F0FF]/30 bg-gradient-to-br from-[#00F0FF]/15 to-[#7B61FF]/15 text-[#00F0FF]">
              <Bot className="h-5 w-5" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/10 px-3 py-1 font-mono text-[11px] text-[#00F0FF]">
              <Sparkles className="h-3 w-3" />
              AI-ACCELERATED WORKFLOW
            </span>
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-[#F8FAFC]">
            AI-Integrated Engineering Workflow
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Modern AI coding tools are embedded directly into my development
            workflow across every website service—accelerating UI prototyping,
            stress-testing complex logic, and shipping custom-built websites
            faster while every architecture decision, animation curve, and line
            of code is reviewed and refined for production maintainability.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="font-mono text-xs font-semibold text-[#00F0FF]">
                Rapid Iteration
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Faster concept-to-staging previews with live feedback loops.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="font-mono text-xs font-semibold text-violet-300">
                Logic Precision
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Automated edge-case verification for calculators, games, and APIs.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="font-mono text-xs font-semibold text-emerald-300">
                Zero Lock-In
              </div>
              <p className="mt-1 text-xs text-slate-400">
                100% clean, custom source code handed over directly to you.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Location & Availability (#about anchor) */}
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6 md:col-span-5 sm:p-7"
        >
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                OPEN FOR PROJECTS
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
              Bali, Indonesia (WITA / GMT+8)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              I&apos;m <strong className="text-white">Naditya Mahardika</strong>{' '}
              (<span className="font-mono text-[#00F0FF]">Naditya-dev3d</span>),
              an independent Full-Stack &amp; 3D Web Developer collaborating with
              startups, UMKM, and international remote clients across Indonesia,
              APAC, Europe, and the US.
            </p>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4 font-mono text-xs text-slate-300">
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#00F0FF]" />
              <span>Timezone: WITA (UTC+8) • Async &amp; Live Calls</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Globe2 className="h-4 w-4 text-[#7B61FF]" />
              <span>Languages: Bahasa Indonesia &amp; English</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
