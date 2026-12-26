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
    canvas.width = 1600
    canvas.height = 460
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const ink = isLight ? '#0F172A' : '#F8FAFC'
      const muted = isLight ? '#475569' : '#CBD5E1'
      const accent = isLight ? '#0284C7' : '#22D3EE'
      const cx = canvas.width / 2

      ctx.textAlign = 'center'
      ctx.font = '600 22px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id'
          ? 'POS 03  ·  ATRIUM SPATIAL WEB (3 TEMA)'
          : 'POS 03  ·  SPATIAL WEB ATRIUM (3 THEMES)',
        cx,
        66
      )

      ctx.font = '600 58px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      ctx.fillText(
        lang === 'id'
          ? 'Eksplorasi 3 Dunia Spatial Web'
          : 'Explore 3 Spatial Web Worlds',
        cx,
        146
      )

      ctx.font = '400 25px "Inter", sans-serif'
      ctx.fillStyle = muted
      ctx.fillText(
        lang === 'id'
          ? '[ A ] Kiri 90°: Sanctuary Villa   ·   [ W ] Depan: Neural Core   ·   [ D ] Kanan 90°: Game Apps'
          : '[ A ] 90° Left: Sanctuary Villa   ·   [ W ] Ahead: Neural Core   ·   [ D ] 90° Right: Game Apps',
        cx,
        226
      )

      ctx.font = '600 20px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id'
          ? 'TEKAN [ A ] / [ W ] / [ D ]  ATAU  KLIK PORTAL UNTUK MASUK'
          : 'PRESS [ A ] / [ W ] / [ D ]  OR  CLICK ANY PORTAL TO ENTER',
        cx,
        304
      )
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [isLight, lang])

  return (
    <Float speed={1.0} rotationIntensity={0.015} floatIntensity={0.12}>
      <mesh position={[0, 3.45, -9.2]} raycast={() => null}>
        <planeGeometry args={[10.2, 2.93]} />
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
      {/* GRAND LEVEL 3 SPATIAL WEB ATRIUM (-24, 27.0, -82) */}
      <group position={[-24, 27.0, -82]}>
        <pointLight position={[0, 6.5, -2]} intensity={22} distance={36} color="#FFFFFF" />
        {activeBranch === null && (
          <Pos3FloatingWelcome isLight={isLight} lang={lang} />
        )}
        <mesh position={[0, -2.9, 0]}>
          <cylinderGeometry args={[11.2, 11.8, 0.16, 64]} />
          <meshStandardMaterial
            color={isLight ? '#FFFFFF' : '#101C2E'}
            metalness={isLight ? 0.2 : 0.84}
            roughness={isLight ? 0.28 : 0.28}
          />
        </mesh>
      </group>

      {activeBranch === null && (
        <>
          <SpatialPortalNode
            branchId="pos3-sanctuary"
            parentPos={3}
            position={sanctuaryBranch.portalPosition}
            rotationY={sanctuaryBranch.portalRotationY}
            badge="TEMA 01 • 90° KIRI"
            title="Sanctuary Architecture"
            subtitle="Tur Vila 3D & Transisi Siang-Malam Real-Time"
          />
          <SpatialPortalNode
            branchId="pos3-neural"
            parentPos={3}
            position={neuralBranch.portalPosition}
            rotationY={neuralBranch.portalRotationY}
            badge="TEMA 02 • DEPAN (0°)"
            title="Neural Core / Brutalist"
            subtitle="Lorong Pameran Teknologi, Game & Industrial"
          />
          <SpatialPortalNode
            branchId="pos3-game"
            parentPos={3}
            position={gameBranch.portalPosition}
            rotationY={gameBranch.portalRotationY}
            badge="TEMA 03 • 90° KANAN"
            title="Game Apps"
            subtitle="Simulasi Interaktif & Catur 3D Langsung di Browser"
          />
        </>
      )}

      {/* THEME 1 CHAMBER (SEALED UNTIL ENTERED) */}
      {activeBranch === 'pos3-sanctuary' && (
        <group position={sanctuaryBranch.center}>
          <mesh position={[0, -2.85, 0]}>
            <cylinderGeometry args={[10.8, 11.4, 0.14, 64]} />
            <meshStandardMaterial
              color={isLight ? '#F8FAFC' : '#0F1A2B'}
              metalness={isLight ? 0.2 : 0.78}
              roughness={isLight ? 0.3 : 0.32}
            />
          </mesh>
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

      {/* THEME 2 CHAMBER (SEALED UNTIL ENTERED) */}
      {activeBranch === 'pos3-neural' && (
        <group position={neuralBranch.center}>
          <pointLight position={[0, 5.0, 0]} intensity={22} distance={28} color="#F0F9FF" />
          <mesh position={[0, -2.85, 0]}>
            <cylinderGeometry args={[10.8, 11.4, 0.14, 64]} />
            <meshStandardMaterial
              color={isLight ? '#F0F9FF' : '#0C1626'}
              metalness={isLight ? 0.2 : 0.85}
              roughness={isLight ? 0.28 : 0.3}
            />
          </mesh>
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

      {/* THEME 3 CHAMBER (SEALED UNTIL ENTERED) */}
      {activeBranch === 'pos3-game' && (
        <group position={gameBranch.center}>
          <pointLight position={[0, 5.0, 0]} intensity={22} distance={28} color="#FFFFFF" />
          <pointLight position={[0, -1.5, 0]} intensity={10} distance={20} color="#06B6D4" />
          <mesh position={[0, -2.85, 0]}>
            <cylinderGeometry args={[10.8, 11.4, 0.14, 64]} />
            <meshStandardMaterial
              color={isLight ? '#F8FAFC' : '#0F1A2C'}
              metalness={isLight ? 0.2 : 0.86}
              roughness={isLight ? 0.28 : 0.26}
            />
          </mesh>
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
