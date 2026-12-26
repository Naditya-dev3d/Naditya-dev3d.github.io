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

function LuxuryMetallicCardSculpture({ isLight }: { isLight: boolean }) {
  const cardRef = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!cardRef.current) return
    cardRef.current.rotation.y += delta * 0.35
    cardRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.7) * 0.14
  })

  return (
    <Float speed={1.4} floatIntensity={0.25}>
      <group ref={cardRef} position={[0, -1.65, -2.4]}>
        <mesh>
          <boxGeometry args={[2.0, 1.24, 0.06]} />
          <meshStandardMaterial
            color={isLight ? '#0284C7' : '#0F2942'}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>
        <mesh position={[-0.58, 0.12, 0.036]}>
          <boxGeometry args={[0.32, 0.24, 0.01]} />
          <meshStandardMaterial
            color="#38BDF8"
            metalness={0.9}
            roughness={0.14}
            emissive="#06B6D4"
            emissiveIntensity={0.45}
          />
        </mesh>
        <mesh position={[0, 0, -0.005]}>
          <boxGeometry args={[2.06, 1.3, 0.03]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#06B6D4"
            emissiveIntensity={0.45}
          />
        </mesh>
      </group>
    </Float>
  )
}

function PerfumeVesselSculpture({ isLight }: { isLight: boolean }) {
  const vesselRef = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (!vesselRef.current) return
    vesselRef.current.rotation.y += delta * 0.32
  })

  return (
    <Float speed={1.5} floatIntensity={0.28}>
      <group ref={vesselRef} position={[0, -1.55, -2.4]}>
        <mesh>
          <boxGeometry args={[0.98, 1.36, 0.6]} />
          <meshPhysicalMaterial
            color={isLight ? '#E0F2FE' : '#BAE6FD'}
            transmission={0.85}
            ior={1.52}
            thickness={1.4}
            roughness={0.07}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <boxGeometry args={[0.74, 1.0, 0.4]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#0284C7"
            emissiveIntensity={0.42}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.4, 32]} />
          <meshStandardMaterial
            color={isLight ? '#FFFFFF' : '#E0F2FE'}
            metalness={0.75}
            roughness={0.16}
          />
        </mesh>
      </group>
    </Float>
  )
}

function Pos2FloatingWelcome({
  isLight,
  lang,
}: {
  isLight: boolean
  lang: 'en' | 'id'
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1600
    canvas.height = 880
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const ink = isLight ? '#0F172A' : '#F8FAFC'
      const muted = isLight ? '#475569' : '#CBD5E1'
      const accent = isLight ? '#0284C7' : '#22D3EE'
      const rule = isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(148, 163, 184, 0.25)'
      const cx = canvas.width / 2

      // Top Eyebrow
      ctx.textAlign = 'center'
      ctx.font = '600 22px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id'
          ? 'POS 02  ·  WEBSITE 3D INTERAKTIF PBR'
          : 'POS 02  ·  INTERACTIVE PBR 3D WEBSITES',
        cx,
        84
      )

      // Editorial Headline (Frameless Floating)
      ctx.font = '600 66px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      ctx.fillText(
        lang === 'id'
          ? 'Pilih Arah Ruang Pamer 3D'
          : 'Choose Your Interactive 3D Wing',
        cx,
        172
      )

      // Concise Explanation of What Pos 2 Offers
      ctx.font = '400 26px "Inter", sans-serif'
      ctx.fillStyle = muted
      ctx.fillText(
        lang === 'id'
          ? 'Zona ini menampilkan dua cabang website 3D interaktif 60 FPS yang berada tepat 90° di kiri dan kanan Anda.'
          : 'This junction opens into two 60 FPS interactive 3D web showcases positioned 90° to your left and right.',
        cx,
        238
      )

      // Subtle Horizontal Hairline Divider
      ctx.strokeStyle = rule
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(160, 296)
      ctx.lineTo(canvas.width - 160, 296)
      ctx.stroke()

      // Center Vertical Hairline Divider Between Left & Right Destinations
      ctx.beginPath()
      ctx.moveTo(cx, 336)
      ctx.lineTo(cx, 668)
      ctx.stroke()

      // LEFT BRANCH SPREAD (90° LEFT — KEY [A])
      ctx.textAlign = 'right'
      const leftX = cx - 76

      ctx.font = '700 22px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id' ? '[ A ]  ←  90° KIRI' : '[ A ]  ←  90° LEFT',
        leftX,
        384
      )

      ctx.font = '700 40px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      ctx.fillText('Fintech & Corporate Luxury', leftX, 452)

      ctx.font = '400 24px "Inter", sans-serif'
      ctx.fillStyle = muted
      ctx.fillText(
        lang === 'id'
          ? 'Kartu titanium 3D PBR & konfigurator'
          : 'Brushed titanium 3D cards & executive',
        leftX,
        514
      )
      ctx.fillText(
        lang === 'id'
          ? 'produk korporat yang merespons kursor.'
          : 'luxury configurators reacting to cursor.',
        leftX,
        552
      )

      ctx.font = '600 20px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id' ? 'Tekan A atau putar ke kiri' : 'Press A or look left',
        leftX,
        626
      )

      // RIGHT BRANCH SPREAD (90° RIGHT — KEY [D])
      ctx.textAlign = 'left'
      const rightX = cx + 76

      ctx.font = '700 22px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id' ? '90° KANAN  →  [ D ]' : '90° RIGHT  →  [ D ]',
        rightX,
        384
      )

      ctx.font = '700 40px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      ctx.fillText('3D Product Scrollytelling', rightX, 452)

      ctx.font = '400 24px "Inter", sans-serif'
      ctx.fillStyle = muted
      ctx.fillText(
        lang === 'id'
          ? 'Presentasi botol parfum kaca refraktif,'
          : 'Refractive glass vessels, skincare &',
        rightX,
        514
      )
      ctx.fillText(
        lang === 'id'
          ? 'skincare, dan produk komersial F&B.'
          : 'commercial F&B scroll choreography.',
        rightX,
        552
      )

      ctx.font = '600 20px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id' ? 'Tekan D atau putar ke kanan' : 'Press D or look right',
        rightX,
        626
      )

      // Bottom Floating Desktop Shortcut Cue
      ctx.textAlign = 'center'
      ctx.font = '600 20px "JetBrains Mono", monospace'
      ctx.fillStyle = muted
      ctx.fillText(
        lang === 'id'
          ? 'SHORTCUT DESKTOP:  [ A ] MASUK KIRI   ·   [ D ] MASUK KANAN   ·   [ SPACE ] KEMBALI'
          : 'DESKTOP SHORTCUT:  [ A ] ENTER LEFT   ·   [ D ] ENTER RIGHT   ·   [ SPACE ] EXIT',
        cx,
        762
      )
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [isLight, lang])

  return (
    <Float speed={1.1} rotationIntensity={0.02} floatIntensity={0.14}>
      <mesh position={[0, 0.45, -8.8]} raycast={() => null}>
        <planeGeometry args={[9.4, 5.17]} />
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

export function Pos2InteractiveZone() {
  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const isLight = theme === 'light'
  const leftProject = useMemo(() => getProjectByGalleryId('pos2-left'), [])
  const rightProject = useMemo(() => getProjectByGalleryId('pos2-right'), [])

  const leftPlacements = useMemo(
    () => buildHybrid360Placements(leftProject.slides, 202),
    [leftProject.slides]
  )
  const rightPlacements = useMemo(
    () => buildHybrid360Placements(rightProject.slides, 209),
    [rightProject.slides]
  )

  const leftBranch = BRANCH_CHAMBERS['pos2-left']
  const rightBranch = BRANCH_CHAMBERS['pos2-right']

  return (
    <group>
      {/* GRAND LEVEL 2 JUNCTION (-24, 13.5, -52) */}
      <group position={[-24, 13.5, -52]}>
        <pointLight position={[0, 5.5, -2]} intensity={20} distance={30} color="#FFFFFF" />
        <pointLight position={[-8, 1.2, 0]} intensity={12} distance={22} color="#38BDF8" />
        <pointLight position={[8, 1.2, 0]} intensity={12} distance={22} color="#06B6D4" />

        {/* Frameless Floating Welcome Typography Directly Ahead on Default Arrival View */}
        {activeBranch === null && (
          <Pos2FloatingWelcome isLight={isLight} lang={lang} />
        )}

        <mesh position={[0, -2.85, 0]}>
          <cylinderGeometry args={[9.8, 10.4, 0.16, 64]} />
          <meshStandardMaterial
            color={isLight ? '#FFFFFF' : '#101C2E'}
            metalness={isLight ? 0.2 : 0.82}
            roughness={isLight ? 0.25 : 0.3}
          />
        </mesh>
      </group>

      {activeBranch === null && (
        <>
          <SpatialPortalNode
            branchId="pos2-left"
            parentPos={2}
            position={leftBranch.portalPosition}
            rotationY={leftBranch.portalRotationY}
            badge="CABANG KIRI (90°) • TEMA 01"
            title="Fintech & Corporate Luxury"
            subtitle="3D Metallic Card & Executive Product Configurator"
          />
          <SpatialPortalNode
            branchId="pos2-right"
            parentPos={2}
            position={rightBranch.portalPosition}
            rotationY={rightBranch.portalRotationY}
            badge="CABANG KANAN (90°) • TEMA 02"
            title="3D Product Scrollytelling"
            subtitle="Refractive Perfume, Skincare & Commercial F&B"
          />
        </>
      )}

      {/* LEFT BRANCH 360° CHAMBER (SEALED UNTIL ENTERED) */}
      {activeBranch === 'pos2-left' && (
        <group position={leftBranch.center}>
          <pointLight position={[0, 5.0, 0]} intensity={22} distance={28} color="#FFFFFF" />
          <pointLight position={[0, -1.5, 0]} intensity={10} distance={20} color="#0284C7" />
          <mesh position={[0, -2.85, 0]}>
            <cylinderGeometry args={[10.8, 11.4, 0.14, 64]} />
            <meshStandardMaterial
              color={isLight ? '#F8FAFC' : '#0F1A2C'}
              metalness={isLight ? 0.2 : 0.84}
              roughness={isLight ? 0.28 : 0.28}
            />
          </mesh>
          <LuxuryMetallicCardSculpture isLight={isLight} />
          {leftPlacements.map((placement) => (
            <FloatingCard360
              key={placement.slide.id}
              project={leftProject}
              placement={placement}
            />
          ))}
        </group>
      )}

      {/* RIGHT BRANCH 360° CHAMBER (SEALED UNTIL ENTERED) */}
      {activeBranch === 'pos2-right' && (
        <group position={rightBranch.center}>
          <pointLight position={[0, 5.0, 0]} intensity={22} distance={28} color="#F0F9FF" />
          <pointLight position={[0, -1.5, 0]} intensity={10} distance={20} color="#06B6D4" />
          <mesh position={[0, -2.85, 0]}>
            <cylinderGeometry args={[10.8, 11.4, 0.14, 64]} />
            <meshStandardMaterial
              color={isLight ? '#F0F9FF' : '#0D1C2B'}
              metalness={isLight ? 0.2 : 0.82}
              roughness={isLight ? 0.28 : 0.28}
            />
          </mesh>
          <PerfumeVesselSculpture isLight={isLight} />
          {rightPlacements.map((placement) => (
            <FloatingCard360
              key={placement.slide.id}
              project={rightProject}
              placement={placement}
            />
          ))}
        </group>
      )}
    </group>
  )
}
