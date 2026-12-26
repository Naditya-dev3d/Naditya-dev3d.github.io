import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import {
  buildHybrid360Placements,
  getProjectByGalleryId,
} from '../../data/projects'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { BRANCH_CHAMBERS } from '../CameraRig'
import { FloatingCard360 } from '../components/FloatingCard360'
import { SpatialPortalNode } from '../components/SpatialPortalNode'
import { ZoneKineticProps } from '../components/ZoneKineticProps'

function SanctuaryVillaSculpture({ isLight }: { isLight: boolean }) {
  const sunLightRef = useRef<THREE.PointLight>(null)
  const villaRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    if (villaRef.current) {
      villaRef.current.rotation.y += delta * 0.16
    }
    if (sunLightRef.current) {
      const cycle = (Math.sin(t * 0.45) + 1) * 0.5
      sunLightRef.current.position.set(
        Math.cos(t * 0.45) * 4.5,
        1.5 + cycle * 3.5,
        -2.2
      )
      sunLightRef.current.intensity = 10 + cycle * 16
      sunLightRef.current.color.setHSL(0.55 - cycle * 0.04, 0.75, 0.72 + cycle * 0.2)
    }
  })

  return (
    <group>
      <pointLight ref={sunLightRef} position={[2, 4, -2]} distance={24} />
      <group ref={villaRef} position={[0, -2.05, -2.5]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.9, 0.14, 2.0]} />
          <meshStandardMaterial color={isLight ? '#E0F2FE' : '#132033'} metalness={0.35} roughness={0.35} />
        </mesh>
        <mesh position={[-0.45, 0.48, -0.15]}>
          <boxGeometry args={[1.6, 0.84, 1.15]} />
          <meshStandardMaterial color={isLight ? '#FFFFFF' : '#CBD5E1'} metalness={0.25} roughness={0.4} />
        </mesh>
        <mesh position={[0.35, 0.94, -0.05]}>
          <boxGeometry args={[2.18, 0.1, 1.4]} />
          <meshStandardMaterial color="#0284C7" metalness={0.45} roughness={0.25} />
        </mesh>
        <mesh position={[0.45, 0.44, 0.15]}>
          <boxGeometry args={[0.96, 0.66, 0.74]} />
          <meshPhysicalMaterial
            color="#38BDF8"
            emissive="#06B6D4"
            emissiveIntensity={0.35}
            transmission={0.65}
            roughness={0.1}
          />
        </mesh>
      </group>
    </group>
  )
}

function BrutalistMonolithSculpture({ isLight }: { isLight: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.22
    }
  })

  return (
    <Float speed={1.1} floatIntensity={0.2}>
      <group ref={groupRef} position={[0, -1.55, -2.5]}>
        <mesh>
          <boxGeometry args={[1.2, 1.9, 1.2]} />
          <meshStandardMaterial
            color={isLight ? '#0284C7' : '#0F1C2E'}
            metalness={0.72}
            roughness={0.26}
          />
        </mesh>
        <mesh scale={[1.3, 1.3, 1.3]}>
          <boxGeometry args={[1.2, 1.9, 1.2]} />
          <meshStandardMaterial
            color={isLight ? '#06B6D4' : '#38BDF8'}
            emissive={isLight ? '#06B6D4' : '#38BDF8'}
            emissiveIntensity={0.45}
            wireframe
          />
        </mesh>
      </group>
    </Float>
  )
}

function GameArenaSculpture({ isLight }: { isLight: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.35
    }
  })

  return (
    <Float speed={1.4} floatIntensity={0.22}>
      <group ref={groupRef} position={[0, -1.75, -2.4]}>
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.88, 1.05, 0.16, 32]} />
          <meshStandardMaterial color={isLight ? '#E0F2FE' : '#112035'} metalness={0.65} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.24, 0.46, 1.02, 24]} />
          <meshStandardMaterial color={isLight ? '#0284C7' : '#BAE6FD'} metalness={0.8} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.88, 0]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#06B6D4"
            emissiveIntensity={0.85}
            metalness={0.8}
            roughness={0.15}
          />
        </mesh>
      </group>
    </Float>
  )
}

function Pos3FloatingWelcome({
  isLight,
  lang,
}: {
  isLight: boolean
  lang: 'en' | 'id'
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1640
    canvas.height = 880
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const ink = isLight ? '#0F172A' : '#F0F9FF'
      const muted = isLight ? '#475569' : '#CBD5E1'
      const accent = isLight ? '#0284C7' : '#22D3EE'
      const rule = isLight ? 'rgba(2, 132, 199, 0.18)' : 'rgba(34, 211, 238, 0.24)'
      const cx = canvas.width / 2

      ctx.textAlign = 'center'
      ctx.font = '700 22px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id'
          ? 'POS 03  ·  ATRIUM SPATIAL WEB (3 PROYEK 3D)'
          : 'POS 03  ·  SPATIAL WEB ATRIUM (3 3D PROJECTS)',
        cx,
        82
      )

      ctx.font = '700 62px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      ctx.fillText(
        lang === 'id'
          ? 'Eksplorasi 3 Dunia Spatial Web'
          : 'Explore 3 Living Spatial Web Worlds',
        cx,
        166
      )

      ctx.font = '400 25px "Inter", sans-serif'
      ctx.fillStyle = muted
      ctx.fillText(
        lang === 'id'
          ? 'Tiga portal proyek berada di sisi Kiri, Kanan, dan Belakang Anda. Tekan shortcut atau putar kamera untuk masuk.'
          : 'Three project portals surround you to the Left, Right, and Behind. Press a shortcut or turn to enter.',
        cx,
        228
      )

      ctx.strokeStyle = rule
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(140, 282)
      ctx.lineTo(canvas.width - 140, 282)
      ctx.stroke()

      // 3 Balanced Columns: Left [A] | Right [D] | Behind [S]
      const cols = [
        {
          x: 310,
          keyLabel: lang === 'id' ? '[ A ]  ←  KIRI (90°)' : '[ A ]  ←  LEFT (90°)',
          project: '01 · Sanctuary Villa',
          desc:
            lang === 'id'
              ? 'Tur properti 3D & transisi siang-malam'
              : '3D villa tour & live day-night lighting',
        },
        {
          x: cx,
          keyLabel: lang === 'id' ? '[ D ]  →  KANAN (90°)' : '[ D ]  →  RIGHT (90°)',
          project: '02 · Neural Core',
          desc:
            lang === 'id'
              ? 'Lorong brutalist 3D teknologi & produk'
              : 'Brutalist 3D tech & industrial showcase',
        },
        {
          x: canvas.width - 310,
          keyLabel: lang === 'id' ? '[ S ]  ↓  BELAKANG (180°)' : '[ S ]  ↓  BEHIND (180°)',
          project: '03 · Game Apps',
          desc:
            lang === 'id'
              ? 'Arena catur & simulasi 3D di browser'
              : 'Playable 3D chess & browser arena',
        },
      ]

      cols.forEach((col) => {
        ctx.textAlign = 'center'
        ctx.font = '700 22px "JetBrains Mono", monospace'
        ctx.fillStyle = accent
        ctx.fillText(col.keyLabel, col.x, 366)

        ctx.font = '700 34px "Space Grotesk", sans-serif'
        ctx.fillStyle = ink
        ctx.fillText(col.project, col.x, 434)

        ctx.font = '400 22px "Inter", sans-serif'
        ctx.fillStyle = muted
        ctx.fillText(col.desc, col.x, 488)
      })

      ctx.strokeStyle = rule
      ctx.beginPath()
      ctx.moveTo(140, 580)
      ctx.lineTo(canvas.width - 140, 580)
      ctx.stroke()

      ctx.textAlign = 'center'
      ctx.font = '700 21px "JetBrains Mono", monospace'
      ctx.fillStyle = ink
      ctx.fillText(
        lang === 'id'
          ? 'SHORTCUT:  [ A ] KIRI   ·   [ D ] KANAN   ·   [ S ] BELAKANG   ·   [ SPACE ] KEMBALI'
          : 'SHORTCUTS:  [ A ] LEFT   ·   [ D ] RIGHT   ·   [ S ] BEHIND   ·   [ SPACE ] EXIT',
        cx,
        652
      )
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [isLight, lang])

  return (
    <Float speed={1.0} rotationIntensity={0.015} floatIntensity={0.1}>
      {/* Lowered cleanly to eye-level center directly ahead of arriving camera */}
      <mesh position={[0, 0.25, -9.8]} raycast={() => null}>
        <planeGeometry args={[10.4, 5.58]} />
        <meshBasicMaterial
          map={texture}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </Float>
  )
}

export function Pos3SpatialZone() {
  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const isLight = theme === 'light'

  const sanctuaryProject = useMemo(
    () => getProjectByGalleryId('pos3-sanctuary'),
    []
  )
  const neuralProject = useMemo(() => getProjectByGalleryId('pos3-neural'), [])
  const gameProject = useMemo(() => getProjectByGalleryId('pos3-game'), [])

  const sanctuaryPlacements = useMemo(
    () => buildHybrid360Placements(sanctuaryProject.slides, 301),
    [sanctuaryProject.slides]
  )
  const neuralPlacements = useMemo(
    () => buildHybrid360Placements(neuralProject.slides, 307),
    [neuralProject.slides]
  )
  const gamePlacements = useMemo(
    () => buildHybrid360Placements(gameProject.slides, 313),
    [gameProject.slides]
  )

  const sanctuaryBranch = BRANCH_CHAMBERS['pos3-sanctuary']
  const neuralBranch = BRANCH_CHAMBERS['pos3-neural']
  const gameBranch = BRANCH_CHAMBERS['pos3-game']

  return (
    <group>
      {/* GRAND LEVEL 3 SPATIAL WEB ATRIUM (-42, 46.0, -148) — WEIGHTLESS FLOATING */}
      <group position={[-42, 46.0, -148]}>
        <pointLight position={[0, 6.5, -2]} intensity={22} distance={40} color="#FFFFFF" />
        {activeBranch === null && (
          <Pos3FloatingWelcome isLight={isLight} lang={lang} />
        )}
      </group>

      {activeBranch === null && (
        <>
          <SpatialPortalNode
            branchId="pos3-sanctuary"
            parentPos={3}
            position={sanctuaryBranch.portalPosition}
            rotationY={sanctuaryBranch.portalRotationY}
            scale={1.1}
            badge={
              lang === 'id'
                ? 'PROYEK 01 • 90° KIRI [A]'
                : 'PROJECT 01 • 90° LEFT [A]'
            }
            title="Sanctuary Architecture"
            subtitle={
              lang === 'id'
                ? 'Tur Vila 3D & Transisi Siang-Malam Real-Time'
                : '3D Villa Tour & Real-Time Day-Night Lighting'
            }
          />
          <SpatialPortalNode
            branchId="pos3-neural"
            parentPos={3}
            position={neuralBranch.portalPosition}
            rotationY={neuralBranch.portalRotationY}
            scale={1.1}
            badge={
              lang === 'id'
                ? 'PROYEK 02 • 90° KANAN [D]'
                : 'PROJECT 02 • 90° RIGHT [D]'
            }
            title="Neural Core / Brutalist"
            subtitle={
              lang === 'id'
                ? 'Lorong Pameran Teknologi, Game & Industrial'
                : 'Brutalist Tech, Gaming & Industrial Exhibition'
            }
          />
          <SpatialPortalNode
            branchId="pos3-game"
            parentPos={3}
            position={gameBranch.portalPosition}
            rotationY={gameBranch.portalRotationY}
            scale={1.1}
            badge={
              lang === 'id'
                ? 'PROYEK 03 • 180° BELAKANG [S]'
                : 'PROJECT 03 • 180° BEHIND [S]'
            }
            title="Game Apps"
            subtitle={
              lang === 'id'
                ? 'Simulasi Interaktif & Catur 3D Langsung di Browser'
                : 'Interactive Simulation & Playable 3D Chess in Browser'
            }
          />
        </>
      )}

      {/* THEME 1 CHAMBER (SEALED UNTIL ENTERED — WEIGHTLESS) */}
      {activeBranch === 'pos3-sanctuary' && (
        <group position={sanctuaryBranch.center}>
          <ZoneKineticProps themeId="pos3-sanctuary" isLight={isLight} />
          <SanctuaryVillaSculpture isLight={isLight} />
          {sanctuaryPlacements.map((placement) => (
            <FloatingCard360
              key={placement.slide.id}
              project={sanctuaryProject}
              placement={placement}
            />
          ))}
        </group>
      )}

      {/* THEME 2 CHAMBER (SEALED UNTIL ENTERED — WEIGHTLESS) */}
      {activeBranch === 'pos3-neural' && (
        <group position={neuralBranch.center}>
          <pointLight position={[0, 5.0, 0]} intensity={22} distance={32} color="#F0F9FF" />
          <ZoneKineticProps themeId="pos3-neural" isLight={isLight} />
          <BrutalistMonolithSculpture isLight={isLight} />
          {neuralPlacements.map((placement) => (
            <FloatingCard360
              key={placement.slide.id}
              project={neuralProject}
              placement={placement}
            />
          ))}
        </group>
      )}

      {/* THEME 3 CHAMBER (SEALED UNTIL ENTERED — WEIGHTLESS) */}
      {activeBranch === 'pos3-game' && (
        <group position={gameBranch.center}>
          <pointLight position={[0, 5.0, 0]} intensity={22} distance={32} color="#FFFFFF" />
          <pointLight position={[0, -1.5, 0]} intensity={10} distance={22} color="#06B6D4" />
          <ZoneKineticProps themeId="pos3-game" isLight={isLight} />
          <GameArenaSculpture isLight={isLight} />
          {gamePlacements.map((placement) => (
            <FloatingCard360
              key={placement.slide.id}
              project={gameProject}
              placement={placement}
            />
          ))}
        </group>
      )}
    </group>
  )
}
