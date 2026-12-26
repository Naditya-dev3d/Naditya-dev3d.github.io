import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ABOUT_PANELS, type AboutPanelData } from '../../data/services'
import { usePortfolioStore } from '../../store/usePortfolioStore'

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}

function FloatingAboutTypography({
  panel,
  position,
  rotationY,
  phase,
  isLight,
}: {
  panel: AboutPanelData
  position: [number, number, number]
  rotationY: number
  phase: number
  isLight: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)

  // Transparent CanvasTexture: pure floating structured typography with ZERO card/box frames
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 760
    canvas.height = 680
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const accent = isLight ? '#0284C7' : '#22D3EE'
      const cyan = isLight ? '#06B6D4' : '#38BDF8'
      const ink = isLight ? '#0F172A' : '#F8FAFC'
      const bodyInk = isLight ? '#334155' : '#CBD5E1'
      const bulletInk = isLight ? '#1E293B' : '#E2E8F0'
      const muted = isLight ? '#64748B' : '#94A3B8'

      // Subtle architectural shadow halo only for crisp legibility against bright/dark space
      ctx.shadowColor = isLight
        ? 'rgba(242, 247, 252, 0.92)'
        : 'rgba(7, 11, 18, 0.9)'
      ctx.shadowBlur = 12

      // Minimal hairline vertical accent bar on the left (no box!)
      ctx.fillStyle = accent
      ctx.fillRect(28, 36, 4, 108)

      // Chapter index & category
      ctx.font = '700 18px "JetBrains Mono", monospace'
      ctx.fillStyle = cyan
      ctx.fillText(`${panel.index}  —  ${panel.category}`, 52, 62)

      // Large floating editorial title
      ctx.font = '700 50px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      const titleLines = wrapLines(ctx, panel.title, 676)
      let cursorY = 122
      titleLines.forEach((line) => {
        ctx.fillText(line, 52, cursorY)
        cursorY += 58
      })

      // Crisp single horizontal hairline rule
      cursorY += 10
      ctx.shadowBlur = 0
      ctx.strokeStyle = isLight
        ? 'rgba(2, 132, 199, 0.45)'
        : 'rgba(56, 189, 248, 0.45)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(52, cursorY)
      ctx.lineTo(708, cursorY)
      ctx.stroke()

      ctx.shadowBlur = 10
      cursorY += 48

      // Floating paragraph summary
      ctx.font = '400 25px "Inter", sans-serif'
      ctx.fillStyle = bodyInk
      const summaryLines = wrapLines(ctx, panel.summary, 668)
      summaryLines.forEach((line) => {
        ctx.fillText(line, 52, cursorY)
        cursorY += 38
      })

      cursorY += 30

      // Clean floating bullet points with minimal diamond markers
      panel.bullets.forEach((bullet) => {
        ctx.fillStyle = cyan
        ctx.save()
        ctx.translate(60, cursorY - 9)
        ctx.rotate(Math.PI / 4)
        ctx.fillRect(-5, -5, 10, 10)
        ctx.restore()

        ctx.font = '500 21px "Inter", sans-serif'
        ctx.fillStyle = bulletInk
        const bLines = wrapLines(ctx, bullet, 636)
        bLines.forEach((line, idx) => {
          ctx.fillText(line, 84, cursorY + idx * 32)
        })
        cursorY += bLines.length * 32 + 20
      })

      // Subtle floating tag line at bottom
      ctx.font = '600 15px "JetBrains Mono", monospace'
      ctx.fillStyle = muted
      ctx.fillText(panel.footerTag, 52, Math.min(cursorY + 26, 650))
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [panel, isLight])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.position.y =
      position[1] + Math.sin(t * 0.65 + phase) * 0.14
  })

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <planeGeometry args={[4.6, 4.1]} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.01}
          side={THREE.DoubleSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

export function Pos4AboutZone() {
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'
  const orbitRingRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.z += delta * 0.08
    }
  })

  // Arrange the 3 About chapters + 1 sculptural horizon ring in a sweeping 360° circle around the camera (-24, 10.5, -138)
  const chapters = useMemo(() => {
    const anglesDeg = [-58, 0, 58]
    const radius = 8.4
    const dummy = new THREE.Object3D()
    return ABOUT_PANELS.map((panel, idx) => {
      const rad = THREE.MathUtils.degToRad(anglesDeg[idx])
      const x = Math.sin(rad) * radius
      const y = idx === 1 ? 0.35 : 0.05
      const z = -Math.cos(rad) * radius
      dummy.position.set(x, y, z)
      dummy.lookAt(0, 0, 0)
      return {
        panel,
        position: [x, y, z] as [number, number, number],
        rotationY: dummy.rotation.y,
        phase: idx * 1.6,
      }
    })
  }, [])

  // Add a fourth floating poetic statement at the rear (180°) so rotating full 360° is rich and balanced
  const rearStatement = useMemo<AboutPanelData>(
    () => ({
      id: 'about-vision',
      index: '04',
      category: 'KOLABORASI & VISI',
      title: 'Bangun Karya Digital Berkelas.',
      summary:
        'Setiap proyek dirancang agar tampil bersih, ringan di semua perangkat, dan memiliki identitas visual yang membedakan brand Anda dari kompetitor.',
      bullets: [
        'Komunikasi langsung & jadwal milestone transparan',
        'Kode sumber rapi, terdokumentasi & mudah dikembangkan',
        'Siap membantu UMKM, startup, hingga brand internasional',
      ],
      footerTag: 'BALI, INDONESIA • GMT+8',
    }),
    []
  )

  return (
    <group position={[-24, 10.6, -138]}>
      {/* Airy Open Gallery Lighting */}
      <pointLight position={[0, 6.0, 0]} intensity={isLight ? 22 : 16} distance={30} color="#FFFFFF" />
      <pointLight position={[0, -2.0, 0]} intensity={10} distance={20} color="#38BDF8" />

      {/* Delicate 360° Halo Ring underfoot & overhead tying the floating text together */}
      <mesh position={[0, -2.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[8.8, 0.025, 12, 96]} />
        <meshStandardMaterial
          color={isLight ? '#0284C7' : '#22D3EE'}
          emissive={isLight ? '#06B6D4' : '#22D3EE'}
          emissiveIntensity={isLight ? 0.55 : 0.8}
        />
      </mesh>
      <mesh ref={orbitRingRef} position={[0, 4.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[6.8, 0.018, 12, 96]} />
        <meshStandardMaterial
          color={isLight ? '#38BDF8' : '#38BDF8'}
          emissive={isLight ? '#38BDF8' : '#38BDF8'}
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Frameless Floating Structured Typography (Front-Left, Front-Center, Front-Right) */}
      {chapters.map((ch) => (
        <FloatingAboutTypography
          key={ch.panel.id}
          panel={ch.panel}
          position={ch.position}
          rotationY={ch.rotationY}
          phase={ch.phase}
          isLight={isLight}
        />
      ))}

      {/* Rear 180° Floating Statement to complete the 360° Ruang About experience */}
      <FloatingAboutTypography
        panel={rearStatement}
        position={[0, 0.15, 8.6]}
        rotationY={Math.PI}
        phase={4.2}
        isLight={isLight}
      />
    </group>
  )
}
