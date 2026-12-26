import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { getAboutPanels } from '../../data/services'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { ZoneKineticProps } from '../components/ZoneKineticProps'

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

// Bright Modern Blue & Cyan Accents for Pos 4 multi-depth floating fragments
const FRAGMENT_ACCENTS = ['#0284C7', '#06B6D4', '#2563EB', '#0EA5E9']

function FloatingFragmentPlane({
  eyebrow,
  headline,
  body,
  bullets,
  accent,
  position,
  rotationY,
  size,
  phase,
  isLight,
}: {
  eyebrow: string
  headline: string
  body?: string
  bullets?: string[]
  accent: string
  position: [number, number, number]
  rotationY: number
  size: [number, number]
  phase: number
  isLight: boolean
}) {
  const ref = useRef<THREE.Group>(null)

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1360
    canvas.height = bullets ? 540 : 560
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const ink = isLight ? '#0F172A' : '#F0F9FF'
      const muted = isLight ? '#334155' : '#CBD5E1'

      // Crisp horizontal azure/cyan accent bar
      ctx.fillStyle = accent
      ctx.fillRect(32, 38, 56, 6)

      ctx.font = '700 24px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(eyebrow.toUpperCase(), 106, 50)

      ctx.font = '700 58px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      const hLines = wrapLines(ctx, headline, 1280)
      let y = 132
      hLines.forEach((line) => {
        ctx.fillText(line, 32, y)
        y += 66
      })

      // Subtle divider hairline
      ctx.strokeStyle = isLight
        ? 'rgba(2, 132, 199, 0.25)'
        : 'rgba(34, 211, 238, 0.28)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(32, y - 22)
      ctx.lineTo(1320, y - 22)
      ctx.stroke()

      y += 26
      if (body) {
        ctx.font = '500 31px "Inter", sans-serif'
        ctx.fillStyle = muted
        const bLines = wrapLines(ctx, body, 1280)
        bLines.slice(0, 5).forEach((line) => {
          ctx.fillText(line, 32, y)
          y += 48
        })
      }

      if (bullets && bullets.length > 0) {
        bullets.forEach((bullet) => {
          ctx.fillStyle = accent
          ctx.save()
          ctx.translate(46, y - 10)
          ctx.rotate(Math.PI / 4)
          ctx.fillRect(-6, -6, 12, 12)
          ctx.restore()

          ctx.font = '500 29px "Inter", sans-serif'
          ctx.fillStyle = muted
          const lines = wrapLines(ctx, bullet, 1230)
          lines.slice(0, 2).forEach((line, idx) => {
            ctx.fillText(line, 76, y + idx * 42)
          })
          y += lines.slice(0, 2).length * 42 + 26
        })
      }
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [eyebrow, headline, body, bullets, accent, isLight])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.y =
      position[1] + Math.sin(state.clock.getElapsedTime() * 0.65 + phase) * 0.1
  })

  return (
    <group ref={ref} position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <planeGeometry args={size} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.01}
          side={THREE.FrontSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

export function Pos4AboutZone() {
  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const isLight = theme === 'light'

  // Wide, grand, collision-free floating 3D planes for each About chapter:
  // Upper Fragment A (y = +2.35, h = 3.46 -> bottom +0.62)
  // Lower Fragment B (y = -1.95, h = 3.22 -> top -0.34)
  // Guaranteed 0.96-unit open vertical air gap (zero collision even during float!)
  const fragments = useMemo(() => {
    const panels = getAboutPanels(lang)
    const baseAngles = [0, -90, 90, 180]
    const items: {
      key: string
      eyebrow: string
      headline: string
      body?: string
      bullets?: string[]
      accent: string
      position: [number, number, number]
      rotationY: number
      size: [number, number]
      phase: number
    }[] = []

    panels.forEach((panel, idx) => {
      const accent = FRAGMENT_ACCENTS[idx % FRAGMENT_ACCENTS.length]
      const deg = baseAngles[idx % baseAngles.length]
      const rad = THREE.MathUtils.degToRad(deg)

      // Fragment A: Grand Upper Headline + Expanded Narrative
      const hR = 11.4
      const hY = 2.35
      const hx = Math.sin(rad) * hR
      const hz = -Math.cos(rad) * hR
      items.push({
        key: `${panel.id}-head-${lang}`,
        eyebrow: `${panel.index} · ${panel.category}`,
        headline: panel.title,
        body: panel.summary,
        accent,
        position: [hx, hY, hz],
        rotationY: Math.atan2(-hx, -hz),
        size: [8.4, 3.46],
        phase: idx * 1.4,
      })

      // Fragment B: Detached Lower Key Highlights (all 3 bullets cleanly listed, zero overlap)
      const dR = 11.8
      const dY = -1.95
      const dx = Math.sin(rad) * dR
      const dz = -Math.cos(rad) * dR
      items.push({
        key: `${panel.id}-detail-${lang}`,
        eyebrow:
          lang === 'id'
            ? `${panel.index} · POIN UTAMA`
            : `${panel.index} · KEY HIGHLIGHTS`,
        headline: panel.footerTag,
        bullets: panel.bullets,
        accent,
        position: [dx, dY, dz],
        rotationY: Math.atan2(-dx, -dz),
        size: [8.4, 3.22],
        phase: idx * 1.4 + 2.1,
      })
    })

    return items
  }, [lang])

  return (
    <group position={[-42, 18.0, -228]}>
      {/* Bright Open-Sky Lighting — Zero Floor */}
      <pointLight
        position={[0, 6.5, 0]}
        intensity={isLight ? 26 : 18}
        distance={36}
        color="#FFFFFF"
      />
      <pointLight
        position={[0, -3.0, 0]}
        intensity={12}
        distance={26}
        color="#22D3EE"
      />

      {/* Contextual Kinetic 3D Mini-Gyroscopes & Orbitals Framing Pos 4 */}
      <ZoneKineticProps themeId="pos4-about" isLight={isLight} />

      {/* Sculptural Aerial Accents Floating Between the Multi-Depth Fragments */}
      <Float speed={1.2} floatIntensity={0.45}>
        <mesh position={[-5.4, 3.4, -7.2]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#0284C7"
            emissive="#0284C7"
            emissiveIntensity={0.32}
            wireframe
          />
        </mesh>
        <mesh position={[5.8, -2.4, -6.2]}>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#06B6D4"
            emissiveIntensity={0.38}
            wireframe
          />
        </mesh>
      </Float>

      {/* 6 Grand Multi-Depth Non-Colliding Floating Typography Fragments */}
      {fragments.map((frag) => (
        <FloatingFragmentPlane
          key={frag.key}
          eyebrow={frag.eyebrow}
          headline={frag.headline}
          body={frag.body}
          bullets={frag.bullets}
          accent={frag.accent}
          position={frag.position}
          rotationY={frag.rotationY}
          size={frag.size}
          phase={frag.phase}
          isLight={isLight}
        />
      ))}
    </group>
  )
}
