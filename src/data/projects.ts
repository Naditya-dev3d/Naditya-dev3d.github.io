export interface ProjectScreenshot {
  src: string
  caption: string
}

export interface TechBadge {
  name: string
  tone: 'cyan' | 'violet' | 'emerald' | 'amber' | 'slate'
}

export interface PortfolioProject {
  id: string
  title: string
  category: string
  tagline: string
  description: string
  longDescription: string
  complexityLabel: string
  complexityScore: 1 | 2 | 3 | 4 | 5
  technicalChallenge: string
  architectureNotes: string
  highlights: string[]
  techStack: TechBadge[]
  liveUrl: string
  repoUrl: string
  screenshots: ProjectScreenshot[]
  featured?: boolean
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'gymcalc',
    title: 'GymCalc',
    category: 'Interactive 3D Fitness Calculator',
    tagline: 'Real-time 3D WebGL body proportion visualizer & scientific fitness suite.',
    description:
      'A 100% client-side, zero-login fitness calculator pairing a real-time Three.js 3D dumbbell stage and 360° interactive body silhouette with Mifflin-St Jeor BMR/TDEE, US Navy Body Fat, Cutting/Maintain/Bulking macro planning, 1RM estimator, and hydration tools.',
    longDescription:
      'GymCalc combines interactive Three.js WebGL visualizations with validated fitness formulas in a zero-build ES Modules architecture. Users can orbit a live 3D body proportion silhouette with a waist measurement ring, toggle Metric (KG/CM) or Imperial (LBS/IN) units, switch between Indonesian & English, export reports as PNG/JPG/PDF/Word/TXT, and explore a 17-muscle-group 1RM calculator with contextual equipment usage guides.',
    complexityLabel: 'Advanced',
    complexityScore: 5,
    technicalChallenge:
      'Synchronizing real-time Three.js 3D body silhouette geometry and orbital dumbbell scenes with live biometric slider inputs, dual unit conversions (KG/CM ↔ LBS/IN), and client-side multi-format report exports.',
    architectureNotes:
      'Modular vanilla ES Modules with native browser Import Maps for Three.js v0.170 (zero bundler required for GitHub Pages), dedicated calculation engines (bmi.js, bmr.js, bodyfat.js, tdee.js, gymtools.js), bilingual i18n dictionary, and localStorage history (up to 10 entries).',
    highlights: [
      'Interactive 3D Hero Dumbbell Stage + 360° draggable Real-Time Proportion Silhouette with physique tier & waist ring',
      'Body Composition Engine: BMI, WHtR, US Navy Body Fat (dynamic Hip input for Female), BMR & TDEE across 5 activity levels',
      'Goal Planner & Macros with live Cutting, Maintain, and Bulking tabs plus Protein/Carb/Fat breakdown',
      '1RM Calculator (Epley & Brzycki average) with cascading 17 muscle groups, exercises, equipment guides & 65%–95% training zones',
      'Daily Water Intake calculator, Light/Dark themes, ID/EN language switch, and PNG/JPG/PDF/DOC/TXT export',
    ],
    techStack: [
      { name: 'Three.js', tone: 'cyan' },
      { name: 'WebGL', tone: 'violet' },
      { name: 'JavaScript (ESM)', tone: 'amber' },
      { name: 'HTML5', tone: 'slate' },
      { name: 'CSS3', tone: 'cyan' },
      { name: 'i18n (ID/EN)', tone: 'emerald' },
    ],
    liveUrl: 'https://naditya-dev3d.github.io/GymCalc/',
    repoUrl: 'https://github.com/Naditya-dev3d/GymCalc',
    screenshots: [
      {
        src: '/assets/projects/gymcalc-1.png',
        caption: 'Hero section with interactive Three.js 3D dumbbell showcase and live metric summary cards (Light Mode, EN).',
      },
      {
        src: '/assets/projects/gymcalc-2.png',
        caption: 'Hero & 3D Interactive Dumbbell Stage in Dark Mode with instant unit & language toggles (EN).',
      },
      {
        src: '/assets/projects/gymcalc-3.png',
        caption: 'Body Composition Calculator with 360° Real-Time 3D Proportion Silhouette and BMI/Body Fat arc gauges (EN).',
      },
      {
        src: '/assets/projects/gymcalc-4.png',
        caption: 'Goal Planner & Macros (Cutting, Maintain, Bulking) paired with image/document export and local history (EN).',
      },
      {
        src: '/assets/projects/gymcalc-5.png',
        caption: 'Extra Training Tools featuring cascading 1RM Calculator, Equipment Usage Guide, and 65%–95% training zones (EN).',
      },
      {
        src: '/assets/projects/gymcalc-6.png',
        caption: 'Daily Water Intake Calculator with environment sweat adjustments and Scientific Formulas / FAQ section (EN).',
      },
    ],
    featured: true,
  },
  {
    id: 'healthtrack',
    title: 'HealtTrack',
    category: 'Smart Health & Wellness App',
    tagline: 'Client-side wellness analytics dashboard with custom Canvas charts & What-If simulator.',
    description:
      'A privacy-first personal health analyzer running entirely in the browser. Supports Quick & Deep Check modes, WHO and Asia-Pacific (Kemenkes) BMI standards, custom HTML5 Canvas bar & 6-axis radar charts, a live What-If habit simulator, and curated ID/EN medical resources.',
    longDescription:
      'HealtTrack empowers users to evaluate daily wellness metrics—weight, height, hydration, sleep, steps, mood, and optional deep-check biometrics (waist, neck, resting heart rate, weekly exercise, sleep quality)—without creating an account. It computes a weighted Health Score, generates Top 3 Priority Actions, renders interactive Canvas visualizations, lets users simulate habit improvements in real time, and exports results to PNG, JPG, PDF, or Word.',
    complexityLabel: 'Advanced',
    complexityScore: 4,
    technicalChallenge:
      'Engineering a multi-dimensional health scoring engine with live What-If projection sliders, custom HTML5 Canvas bar & 6-axis radar charts, and dynamic ID/EN localization including region-specific Kemenkes vs. WHO/NHS/CDC references.',
    architectureNotes:
      'Clean separation of concerns across health-engine.js, charts.js, scene3d.js, motion3d.js, report-export.js, and i18n.js—delivering instant zero-backend calculations, metric/imperial switching, and built-in PDF wellness guide.',
    highlights: [
      'Quick Check & Deep Check modes supporting both Asia-Pacific (Kemenkes) and WHO Global BMI standards',
      'Radial Health Score gauge, 6-category breakdown (BMI, Hydration, Sleep, Steps, Mood, Lifestyle) & Top 3 Priority Actions',
      'Custom HTML5 Canvas Daily Target Progress bar chart & 6-axis Wellness Balance Radar chart',
      'Real-time What-If Simulator sliders projecting instant Health Score gains as hydration, sleep, and steps change',
      'Quick Wellness Tools (90-minute Sleep Cycle Bedtime Calculator & 4-question Stress Check) + PNG/JPG/PDF/DOC export',
    ],
    techStack: [
      { name: 'JavaScript', tone: 'amber' },
      { name: 'HTML5 Canvas', tone: 'cyan' },
      { name: '3D Ambient Scene', tone: 'violet' },
      { name: 'CSS3', tone: 'slate' },
      { name: 'Report Export', tone: 'emerald' },
      { name: 'i18n (ID/EN)', tone: 'emerald' },
    ],
    liveUrl: 'https://naditya-dev3d.github.io/HealtTrack/',
    repoUrl: 'https://github.com/Naditya-dev3d/HealtTrack',
    screenshots: [
      {
        src: '/assets/projects/healthtrack-1.png',
        caption: 'Hero overview with Session Summary card, Demo Data trigger, and bilingual EN/ID + unit preferences bar (EN).',
      },
      {
        src: '/assets/projects/healthtrack-2.png',
        caption: 'Deep Check Health Calculator with WHO/Asia-Pacific BMI switch, daily inputs, profile, and advanced biometrics (EN).',
      },
      {
        src: '/assets/projects/healthtrack-3.png',
        caption: 'Health Analysis Result featuring radial Health Score gauge, BMI & hydration targets, breakdown, and Top 3 Priority Actions (EN).',
      },
      {
        src: '/assets/projects/healthtrack-4.png',
        caption: 'Personal Body & Nutrition Metrics showing BMR, TDEE, daily macronutrients, body composition, and Current vs Ideal table (EN).',
      },
      {
        src: '/assets/projects/healthtrack-5.png',
        caption: 'Interactive Visualizations: Daily Target Progress bar chart, 6-axis Wellness Balance Radar, and live What-If simulator (EN).',
      },
      {
        src: '/assets/projects/healthtrack-6.png',
        caption: 'Quick Wellness Tools featuring 90-minute sleep-cycle Ideal Bedtime Calculator and 4-question Quick Stress Check (EN).',
      },
    ],
  },
  {
    id: 'webchess',
    title: 'Web_Chess',
    category: 'Strategy Game Engine',
    tagline: 'Modular browser chess platform with 6-tier AI, Training mode, hints, and dual clocks.',
    description:
      'A sleek browser-based chess application built on chess.js supporting Local pass-and-play, Training mode, and 6-level VS AI matches (Easy to Insane), complete with interactive move hints, undo, algebraic move history, toggleable 5-minute countdown clocks, and board flipping.',
    longDescription:
      'Web_Chess delivers a responsive three-column desktop chess workspace with clean modular architecture separating game rules, AI evaluation, modes, and UI rendering. Players can test openings in Training mode, play locally, or challenge 6 AI difficulty tiers with visual legal-move indicators, last-move square highlights, real-time toast feedback, Dark/Light themes, and full Indonesian/English localization.',
    complexityLabel: 'Intermediate–Advanced',
    complexityScore: 4,
    technicalChallenge:
      'Integrating full chess rule validation via chess.js with a 6-difficulty AI opponent, interactive hint suggestion highlighting, synchronized dual countdown timers, undo state management, and instant board orientation flipping.',
    architectureNotes:
      'Modular ES Modules directory structure (js/ai, js/app, js/game, js/modes, js/ui, js/utils) paired with chess.js v1.4.0 via ESM CDN, URL hash mode routing (#ai, #training), and multi-stylesheet theme architecture.',
    highlights: [
      'Three play modes: Local pass-and-play, Training (#training), and VS AI (#ai) with 6 difficulty tiers (Easy to Insane)',
      'Interactive 8×8 board with click-to-move validation, legal destination dots, capture rings, and last-move highlights',
      'Built-in Hint engine (highlights recommended move & shows toast), Undo history, Flip Board, and How-to-Play modal',
      'Standard algebraic Move History panel paired with toggleable dual 05:00 countdown clocks for White and Black',
      'Instant Dark/Light theme switch and complete Indonesian (ID) / English (EN) UI translation',
    ],
    techStack: [
      { name: 'JavaScript (ESM)', tone: 'amber' },
      { name: 'chess.js', tone: 'cyan' },
      { name: 'AI Search Engine', tone: 'violet' },
      { name: 'HTML5', tone: 'slate' },
      { name: 'CSS3 Themes', tone: 'cyan' },
      { name: 'i18n (ID/EN)', tone: 'emerald' },
    ],
    liveUrl: 'https://naditya-dev3d.github.io/Web_Chess/',
    repoUrl: 'https://github.com/Naditya-dev3d/Web_Chess',
    screenshots: [
      {
        src: '/assets/projects/webchess-1.png',
        caption: 'Main three-column chess workspace in Dark theme with Game Setup, interactive 8×8 board, Move History, and Clocks (EN).',
      },
      {
        src: '/assets/projects/webchess-2.png',
        caption: 'Active VS AI match displaying opening moves, last-move square highlights, and algebraic move history (EN).',
      },
      {
        src: '/assets/projects/webchess-3.png',
        caption: 'Built-in Hint overlay highlighting recommended move with green indicators and non-blocking toast notification (EN).',
      },
      {
        src: '/assets/projects/webchess-4.png',
        caption: 'Interactive How-to-Play help modal explaining click-to-move controls and Local, VS AI, and Training modes (EN).',
      },
      {
        src: '/assets/projects/webchess-5.png',
        caption: 'Light theme with Training mode active and flipped Black-at-bottom board perspective (EN).',
      },
      {
        src: '/assets/projects/webchess-6.png',
        caption: 'Light theme Local pass-and-play match with active dual 05:00 countdown clocks and algebraic move history (EN).',
      },
    ],
  },
]
