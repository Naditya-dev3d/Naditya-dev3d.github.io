import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Grid } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'

export function AmbientEnvironment() {
  const dustRef = useRef<THREE.Points>(null)
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'

  // Whisper-fine atmospheric light motes (subtle & refined, never noisy)
  const { positions, colors } = useMemo(() => {
    const count = 420
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const cPrimary = new THREE.Color(isLight ? '#94A3B8' : '#38BDF8')
    const cCyan = new THREE.Color(isLight ? '#7DD3FC' : '#22D3EE')
    const cSoft = new THREE.Color(isLight ? '#CBD5E1' : '#94A3B8')

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453
      const s2 = Math.sin(i * 78.233) * 43758.5453
      const s3 = Math.sin(i * 45.164) * 43758.5453
      const r1 = s1 - Math.floor(s1)
      const r2 = s2 - Math.floor(s2)
      const r3 = s3 - Math.floor(s3)

      pos[i * 3] = -60 + r1 * 110
      pos[i * 3 + 1] = -2 + r2 * 40
      pos[i * 3 + 2] = 16 - r3 * 165

      const pick = i % 3 === 0 ? cCyan : i % 2 === 0 ? cPrimary : cSoft
      col[i * 3] = pick.r
      col[i * 3 + 1] = pick.g
      col[i * 3 + 2] = pick.b
    }

    return { positions: pos, colors: col }
  }, [isLight])

  useFrame((_, delta) => {
    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.0025
    }
  })

  const gridCell = isLight ? '#D7E2EC' : '#1E293B'
  const gridSection = isLight ? '#B6C8DA' : '#0284C7'

  return (
    <group>
      {/* Subtle Porcelain Studio Floor Plane under Pos 0 & Pos 1 */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.24, -18]}
      >
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial
          color={isLight ? '#F2F6FA' : '#080D16'}
          roughness={isLight ? 0.34 : 0.6}
          metalness={isLight ? 0.08 : 0.2}
        />
      </mesh>

      {/* Level 1 Hairline Architectural Floor Grid — Pos 0 Entrance & Pos 1 Grand Stage */}
      <Grid
        position={[0, -1.2, -16]}
        args={[96, 110]}
        cellSize={3.2}
        cellThickness={0.38}
        cellColor={gridCell}
        sectionSize={12.8}
        sectionThickness={0.65}
        sectionColor={gridSection}
        fadeDistance={75}
        fadeStrength={1.6}
      />

      {/* Level 2 Hairline Floor Grid — Pos 2 Interactive 3D Junction & Dual 90° Branches */}
      <Grid
        position={[-24, 10.5, -52]}
        args={[96, 46]}
        cellSize={3.0}
        cellThickness={0.4}
        cellColor={gridCell}
        sectionSize={12}
        sectionThickness={0.7}
        sectionColor={gridSection}
        fadeDistance={72}
        fadeStrength={1.5}
      />

      {/* Level 3 Hairline Floor Grid — Pos 3 Spatial Web Atrium */}
      <Grid
        position={[-24, 24.0, -90]}
        args={[108, 44]}
        cellSize={3.0}
        cellThickness={0.4}
        cellColor={gridCell}
        sectionSize={12}
        sectionThickness={0.7}
        sectionColor={gridSection}
        fadeDistance={72}
        fadeStrength={1.5}
      />

      {/* Pos 4 Mezzanine Hairline Grid — Ruang About */}
      <Grid
        position={[-24, 7.5, -142]}
        args={[58, 36]}
        cellSize={3.0}
        cellThickness={0.4}
        cellColor={gridCell}
        sectionSize={12}
        sectionThickness={0.7}
        sectionColor={gridSection}
        fadeDistance={56}
        fadeStrength={1.5}
      />

      {/* Pos 5 Wing Hairline Grid — Tech Stack & Service Packages */}
      <Grid
        position={[18, 3.0, -92]}
        args={[58, 48]}
        cellSize={3.0}
        cellThickness={0.4}
        cellColor={gridCell}
        sectionSize={12}
        sectionThickness={0.7}
        sectionColor={gridSection}
        fadeDistance={56}
        fadeStrength={1.5}
      />

      {/* Whisper-Fine Atmospheric Light Motes */}
      <points ref={dustRef} key={theme}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isLight ? 0.055 : 0.07}
          vertexColors
          transparent
          opacity={isLight ? 0.32 : 0.52}
          sizeAttenuation
          depthWrite={false}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
