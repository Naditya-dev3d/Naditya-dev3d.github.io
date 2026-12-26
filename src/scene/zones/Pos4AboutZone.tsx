import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { ABOUT_PANELS } from '../../data/services'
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

// Warm Gallery Palette accents for Pos 4 multi-depth floating fragments
const FRAGMENT_ACCENTS = ['#C85A2B', '#1E5B4C', '#C49A45', '#4F46E5']

function FloatingFragmentPlane({
  eyebrow,
  headline,
  body,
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
    canvas.width = 880
    canvas.height = body ? 420 : 280
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const ink = isLight ? '#171412' : '#F6F1E9'
      const muted = isLight ? '#5C534A' : '#CFC3B4'

      // Minimal horizontal copper/gold accent dash
      ctx.fillStyle = accent
      ctx.fillRect(24, 34, 42, 5)

      ctx.font = '700 20px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(eyebrow.toUpperCase(), 80, 44)

      ctx.font = '700 48px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      const hLines = wrapLines(ctx, headline, 820)
      let y = 114
      hLines.forEach((line) => {
        ctx.fillText(line, 24, y)
        y += 56
      })

      if (body) {
        y += 12
        ctx.font = '500 25px "Inter", sans-serif'
        ctx.fillStyle = muted
        const bLines = wrapLines(ctx, body, 820)
        bLines.slice(0, 4).forEach((line) => {
          ctx.fillText(line, 24, y)
          y += 38
        })
      }
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [eyebrow, headline, body, accent, isLight])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.y =
      position[1] + Math.sin(state.clock.getElapsedTime() * 0.65 + phase) * 0.24
  })

  return (
    <group ref={ref} position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <planeGeometry args={size} />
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

  // Break every About chapter into TWO separate floating 3D planes at different depths,
  // heights, and angles so information floats organically in space — NEVER one stiff slab!
  const fragments = useMemo(() => {
    const baseAngles = [-14, -104, 76, 166]
    const dummy = new THREE.Object3D()
    const items: {
      key: string
      eyebrow: string
      headline: string
      body?: string
      accent: string
      position: [number, number, number]
      rotationY: number
      size: [number, number]
      phase: number
    }[] = []

    ABOUT_PANELS.forEach((panel, idx) => {
      const accent = FRAGMENT_ACCENTS[idx % FRAGMENT_ACCENTS.length]
      const headDeg = baseAngles[idx % baseAngles.length]
      const detailDeg = headDeg + 26

      // Fragment A: Bold Floating Headline + Core Summary (higher, closer)
      const hRad = THREE.MathUtils.degToRad(headDeg)
      const hR = 9.4 + (idx % 2) * 0.9
      const hY = 1.45 + (idx % 2 === 0 ? 0.35 : -0.25)
      const hx = Math.sin(hRad) * hR
      const hz = -Math.cos(hRad) * hR
      dummy.position.set(hx, hY, hz)
      dummy.lookAt(0, hY * 0.25, 0)
      items.push({
        key: `${panel.id}-head`,
        eyebrow: `${panel.index} · ${panel.category}`,
        headline: panel.title,
        body: panel.summary,
        accent,
        position: [hx, hY, hz],
        rotationY: dummy.rotation.y,
        size: [5.6, 2.7],
        phase: idx * 1.4,
      })

      // Fragment B: Detached Floating Key Highlights (lower, slightly further right & deeper)
      const dRad = THREE.MathUtils.degToRad(detailDeg)
      const dR = 11.4 + (idx % 2) * 0.7
      const dY = -1.35 + (idx % 2 === 0 ? -0.25 : 0.35)
      const dx = Math.sin(dRad) * dR
      const dz = -Math.cos(dRad) * dR
      dummy.position.set(dx, dY, dz)
      dummy.lookAt(0, dY * 0.25, 0)
      items.push({
        key: `${panel.id}-detail`,
        eyebrow: `${panel.index} · KEY HIGHLIGHTS`,
        headline: panel.bullets[0] ?? panel.title,
        body: panel.bullets.slice(1, 3).join('  •  '),
        accent,
        position: [dx, dY, dz],
        rotationY: dummy.rotation.y,
        size: [5.4, 2.6],
        phase: idx * 1.4 + 2.1,
      })
    })

    return items
  }, [])

  return (
    <group position={[-42, 18.0, -228]}>
      {/* Warm Sunlit Open-Sky Lighting — Zero Floor */}
      <pointLight
        position={[0, 6.5, 0]}
        intensity={isLight ? 24 : 18}
        distance={36}
        color="#FFF4E0"
      />
      <pointLight
        position={[0, -3.0, 0]}
        intensity={12}
        distance={26}
        color="#E8B959"
      />

      {/* Sculptural Aerial Accents Floating Between the Multi-Depth Fragments */}
      <Float speed={1.2} floatIntensity={0.45}>
        <mesh position={[-5.4, 3.4, -7.2]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#C85A2B"
            emissive="#C85A2B"
            emissiveIntensity={0.28}
            wireframe
          />
        </mesh>
        <mesh position={[5.8, -2.4, -6.2]}>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#1E5B4C"
            emissive="#1E5B4C"
            emissiveIntensity={0.32}
            wireframe
          />
        </mesh>
      </Float>

      {/* 8 Multi-Depth Scattered Floating Typography Fragments */}
      {fragments.map((frag) => (
        <FloatingFragmentPlane
          key={frag.key}
          eyebrow={frag.eyebrow}
          headline={frag.headline}
          body={frag.body}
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
