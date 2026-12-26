import { create } from 'zustand'
import type { BranchId, ShowcaseProject, WaypointPos } from '../data/projects'

export type ThemeMode = 'light' | 'dark'
export type LangMode = 'en' | 'id'

export interface WaypointMeta {
  pos: WaypointPos
  code: string
  label: string
  labelId: string
  subtitle: string
  t: number
}

export const WAYPOINTS: WaypointMeta[] = [
  {
    pos: 0,
    code: 'POS 00',
    label: 'Entrance',
    labelId: 'Beranda',
    subtitle: 'Hero Centerpiece',
    t: 0,
  },
  {
    pos: 1,
    code: 'POS 01',
    label: 'Landing Page',
    labelId: 'Landing Page',
    subtitle: 'General Commercial Stage',
    t: 1 / 6,
  },
  {
    pos: 2,
    code: 'POS 02',
    label: 'Interactive 3D',
    labelId: '3D Interaktif',
    subtitle: 'Level 02 — Dual Branch',
    t: 2 / 6,
  },
  {
    pos: 3,
    code: 'POS 03',
    label: 'Spatial Web',
    labelId: 'Web Spasial',
    subtitle: 'Level 03 — 3 Living Portals',
    t: 3 / 6,
  },
  {
    pos: 4,
    code: 'POS 04',
    label: 'About Room',
    labelId: 'Ruang About',
    subtitle: 'Philosophy & AI Workflow',
    t: 4 / 6,
  },
  {
    pos: 5,
    code: 'POS 05',
    label: 'Tech & Offer',
    labelId: 'Tech & Paket',
    subtitle: '180° Stack & Freelance Hub',
    t: 5 / 6,
  },
]

export const BRANCH_LABELS: Record<BranchId, string> = {
  'pos2-left': 'POS 02A — FINTECH & CORPORATE LUXURY',
  'pos2-right': 'POS 02B — 3D PRODUCT SCROLLYTELLING',
  'pos3-sanctuary': 'POS 03A — SANCTUARY ARCHITECTURE',
  'pos3-neural': 'POS 03B — NEURAL CORE / BRUTALIST',
  'pos3-game': 'POS 03C — PLAYABLE WEB GAME APPS',
  'pos5-tech': 'POS 05A — CORE TECH STACK',
  'pos5-services': 'POS 05B — SERVICE PACKAGES',
}

interface PortfolioState {
  scrollProgress: number
  currentPos: WaypointPos
  activeBranch: BranchId | null
  selectedProject: ShowcaseProject | null
  selectedSlideIndex: number
  isServicesModalOpen: boolean
  isLoaded: boolean
  theme: ThemeMode
  lang: LangMode
  lookSensitivity: number
  enable360: boolean
  isAutoPlaying: boolean
  autoPlayIntervalSec: number
  jumpRequest: { pos: WaypointPos; nonce: number } | null
  scrubRequest: { t: number; nonce: number } | null

  setScrollTelemetry: (progress: number, pos: WaypointPos) => void
  jumpToPos: (pos: WaypointPos) => void
  scrubToProgress: (t: number) => void
  enterBranch: (branch: BranchId) => void
  exitBranch: () => void
  openProjectModal: (project: ShowcaseProject, slideIndex?: number) => void
  closeProjectModal: () => void
  setServicesModalOpen: (open: boolean) => void
  setLoaded: (loaded: boolean) => void
  toggleTheme: () => void
  toggleLang: () => void
  toggle360: () => void
  toggleAutoPlay: () => void
  stopAutoPlay: () => void
  setAutoPlayIntervalSec: (sec: number) => void
  setLookSensitivity: (val: number) => void
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light'
  const saved = window.localStorage.getItem('naditya-spatial-theme')
  return saved === 'dark' ? 'dark' : 'light'
}

function getInitialLang(): LangMode {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem('naditya-spatial-lang')
  return saved === 'id' ? 'id' : 'en'
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  scrollProgress: 0,
  currentPos: 0,
  activeBranch: null,
  selectedProject: null,
  selectedSlideIndex: 0,
  isServicesModalOpen: false,
  isLoaded: false,
  theme: getInitialTheme(),
  lang: getInitialLang(),
  lookSensitivity: 1.0,
  enable360: true,
  isAutoPlaying: false,
  autoPlayIntervalSec: 5,
  jumpRequest: null,
  scrubRequest: null,

  setScrollTelemetry: (progress, pos) =>
    set((state) => {
      if (
        Math.abs(state.scrollProgress - progress) < 0.0005 &&
        state.currentPos === pos
      ) {
        return state
      }
      return { scrollProgress: progress, currentPos: pos }
    }),

  jumpToPos: (pos) =>
    set((state) => ({
      activeBranch: null,
      selectedProject: null,
      jumpRequest: { pos, nonce: (state.jumpRequest?.nonce ?? 0) + 1 },
    })),

  scrubToProgress: (t) =>
    set((state) => ({
      activeBranch: null,
      selectedProject: null,
      isAutoPlaying: false,
      scrubRequest: {
        t: Math.max(0, Math.min(5 / 6, t)),
        nonce: (state.scrubRequest?.nonce ?? 0) + 1,
      },
    })),

  enterBranch: (branch) =>
    set({
      activeBranch: branch,
      selectedProject: null,
      isAutoPlaying: false,
    }),

  exitBranch: () =>
    set({
      activeBranch: null,
      selectedProject: null,
    }),

  openProjectModal: (project, slideIndex = 0) =>
    set({
      selectedProject: project,
      selectedSlideIndex: slideIndex,
      isServicesModalOpen: false,
      isAutoPlaying: false,
    }),

  closeProjectModal: () =>
    set({
      selectedProject: null,
    }),

  setServicesModalOpen: (open) =>
    set({
      isServicesModalOpen: open,
      ...(open ? { selectedProject: null, isAutoPlaying: false } : {}),
    }),

  setLoaded: (loaded) => set({ isLoaded: loaded }),

  toggleTheme: () =>
    set((state) => {
      const next: ThemeMode = state.theme === 'light' ? 'dark' : 'light'
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('naditya-spatial-theme', next)
      }
      return { theme: next }
    }),

  toggleLang: () =>
    set((state) => {
      const next: LangMode = state.lang === 'en' ? 'id' : 'en'
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('naditya-spatial-lang', next)
      }
      return { lang: next }
    }),

  toggle360: () =>
    set((state) => ({
      enable360: !state.enable360,
    })),

  toggleAutoPlay: () =>
    set((state) => {
      const next = !state.isAutoPlaying
      if (!next) {
        return { isAutoPlaying: false }
      }
      // Immediately move from current Pos to the next Pos in a loop (0->1->2->3->4->5->0)
      const nextPos = ((state.currentPos + 1) % 6) as WaypointPos
      return {
        isAutoPlaying: true,
        activeBranch: null,
        selectedProject: null,
        isServicesModalOpen: false,
        jumpRequest: { pos: nextPos, nonce: (state.jumpRequest?.nonce ?? 0) + 1 },
      }
    }),

  stopAutoPlay: () => set({ isAutoPlaying: false }),

  setAutoPlayIntervalSec: (sec) =>
    set({ autoPlayIntervalSec: Math.max(1, Math.min(60, Math.round(sec))) }),

  setLookSensitivity: (val) =>
    set({ lookSensitivity: Math.max(0.3, Math.min(2.5, val)) }),
}))
