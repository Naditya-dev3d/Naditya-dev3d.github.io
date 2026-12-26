import { create } from 'zustand'
import type { BranchId, ShowcaseProject, WaypointPos } from '../data/projects'

export interface WaypointMeta {
  pos: WaypointPos
  code: string
  label: string
  subtitle: string
  t: number
}

export const WAYPOINTS: WaypointMeta[] = [
  {
    pos: 0,
    code: 'POS 00',
    label: 'Entrance',
    subtitle: 'Hero Centerpiece',
    t: 0,
  },
  {
    pos: 1,
    code: 'POS 01',
    label: 'Landing Page',
    subtitle: 'General Commercial Stage',
    t: 1 / 6,
  },
  {
    pos: 2,
    code: 'POS 02',
    label: 'Interactive 3D',
    subtitle: 'Level 02 — Dual Branch',
    t: 2 / 6,
  },
  {
    pos: 3,
    code: 'POS 03',
    label: 'Spatial Web',
    subtitle: 'Level 03 — 3 Living Portals',
    t: 3 / 6,
  },
  {
    pos: 4,
    code: 'POS 04',
    label: 'Ruang About',
    subtitle: 'Philosophy & AI Workflow',
    t: 4 / 6,
  },
  {
    pos: 5,
    code: 'POS 05',
    label: 'Tech & Offer',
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
}

interface PortfolioState {
  scrollProgress: number
  currentPos: WaypointPos
  activeBranch: BranchId | null
  selectedProject: ShowcaseProject | null
  selectedSlideIndex: number
  isServicesModalOpen: boolean
  isLoaded: boolean
  jumpRequest: { pos: WaypointPos; nonce: number } | null

  setScrollTelemetry: (progress: number, pos: WaypointPos) => void
  jumpToPos: (pos: WaypointPos) => void
  enterBranch: (branch: BranchId) => void
  exitBranch: () => void
  openProjectModal: (project: ShowcaseProject, slideIndex?: number) => void
  closeProjectModal: () => void
  setServicesModalOpen: (open: boolean) => void
  setLoaded: (loaded: boolean) => void
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  scrollProgress: 0,
  currentPos: 0,
  activeBranch: null,
  selectedProject: null,
  selectedSlideIndex: 0,
  isServicesModalOpen: false,
  isLoaded: false,
  jumpRequest: null,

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

  enterBranch: (branch) =>
    set({
      activeBranch: branch,
      selectedProject: null,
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
    }),

  closeProjectModal: () =>
    set({
      selectedProject: null,
    }),

  setServicesModalOpen: (open) =>
    set({
      isServicesModalOpen: open,
      ...(open ? { selectedProject: null } : {}),
    }),

  setLoaded: (loaded) => set({ isLoaded: loaded }),
}))
