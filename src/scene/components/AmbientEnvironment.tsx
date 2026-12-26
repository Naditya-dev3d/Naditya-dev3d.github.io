import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Grid } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'

export function AmbientEnvironment() {
  const dustRef = useRef<THREE.Points>(null)
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'

  // Memoized grand atmospheric dust / light motes spanning the wider multi-level atrium
  const { positions, colors } = useMemo(() => {
    const count = 1100
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const cPrimary = new THREE.Color(isLight ? '#0284C7' : '#38BDF8')
    const cCyan = new THREE.Color(isLight ? '#06B6D4' : '#22D3EE')
    const cSoft = new THREE.Color(isLight ? '#93C5FD' : '#CBD5E1')

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453
      const s2 = Math.sin(i * 78.233) * 43758.5453
      const s3 = Math.sin(i * 45.164) * 43758.5453
      const r1 = s1 - Math.floor(s1)
      const r2 = s2 - Math.floor(s2)
      const r3 = s3 - Math.floor(s3)

      pos[i * 3] = -60 + r1 * 105
      pos[i * 3 + 1] = -3 + r2 * 44
      pos[i * 3 + 2] = 20 - r3 * 165

      const pick = i % 3 === 0 ? cCyan : i % 2 === 0 ? cPrimary : cSoft
      col[i * 3] = pick.r
      col[i * 3 + 1] = pick.g
      col[i * 3 + 2] = pick.b
    }

    return { positions: pos, colors: col }
  }, [isLight])

  // Towering colonnade ribs guiding Pos 0 -> Pos 1 straight avenue
  const corridorZOffsets = useMemo(() => [-4, -10, -16, -22], [])
  const level3GuideZ = useMemo(() => [-62, -68, -74], [])

  useFrame((_, delta) => {
    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.0035
    }
  })

  const gridCell = isLight ? '#CBD5E1' : '#1E293B'
  const gridSection = isLight ? '#38BDF8' : '#0284C7'
  const ribColor = isLight ? '#FFFFFF' : '#172133'
  const lintelColor = isLight ? '#E0F2FE' : '#1E2E48'
  const trackColor = isLight ? '#0284C7' : '#22D3EE'

  return (
    <group>
      {/* Vast Level 1 Floor Grid — Pos 0 Entrance & Pos 1 Straight Grand Stage */}
      <Grid
        position={[0, -1.2, -16]}
        args={[96, 110]}
        cellSize={2.5}
        cellThickness={0.55}
        cellColor={gridCell}
        sectionSize={10}
        sectionThickness={1.0}
        sectionColor={gridSection}
        fadeDistance={88}
        fadeStrength={1.25}
      />

      {/* Vast Level 2 Floor Grid — Pos 2 Interactive 3D Junction & Dual 90° Branches */}
      <Grid
        position={[-24, 10.5, -52]}
        args={[96, 46]}
        cellSize={2.5}
        cellThickness={0.55}
        cellColor={gridCell}
        sectionSize={10}
        sectionThickness={1.0}
        sectionColor={gridSection}
        fadeDistance={78}
        fadeStrength={1.25}
      />

      {/* Vast Level 3 Floor Grid — Pos 3 Spatial Web Atrium (ends cleanly before Pos 4 open-air descent!) */}
      <Grid
        position={[-24, 24.0, -90]}
        args={[108, 44]}
        cellSize={2.5}
        cellThickness={0.55}
        cellColor={gridCell}
        sectionSize={10}
        sectionThickness={1.0}
        sectionColor={gridSection}
        fadeDistance={78}
        fadeStrength={1.25}
      />

      {/* Pos 4 Mezzanine Grid — Ruang About (past Level 3 edge, zero collision) */}
      <Grid
        position={[-24, 7.5, -142]}
        args={[58, 36]}
        cellSize={2.5}
        cellThickness={0.55}
        cellColor={gridCell}
        sectionSize={10}
        sectionThickness={1.0}
        sectionColor={gridSection}
        fadeDistance={60}
        fadeStrength={1.3}
      />

      {/* Pos 5 Wing Grid — 180° Tech Stack & Freelance Offer */}
      <Grid
        position={[18, 3.0, -92]}
        args={[58, 48]}
        cellSize={2.5}
        cellThickness={0.55}
        cellColor={gridCell}
        sectionSize={10}
        sectionThickness={1.0}
        sectionColor={gridSection}
        fadeDistance={60}
        fadeStrength={1.3}
      />

      {/* Pos 0 -> Pos 1 Grand Straight Colonnade (Wider & Taller for Open Monumental Feel) */}
      <group>
        {corridorZOffsets.map((z) => (
          <group key={z} position={[0, 2.6, z]}>
            <mesh position={[-6.8, 0, 0]}>
              <boxGeometry args={[0.14, 7.8, 0.34]} />
              <meshStandardMaterial
                color={ribColor}
                metalness={isLight ? 0.25 : 0.8}
                roughness={isLight ? 0.2 : 0.28}
              />
            </mesh>
            <mesh position={[6.8, 0, 0]}>
              <boxGeometry args={[0.14, 7.8, 0.34]} />
              <meshStandardMaterial
                color={ribColor}
                metalness={isLight ? 0.25 : 0.8}
                roughness={isLight ? 0.2 : 0.28}
              />
            </mesh>
            <mesh position={[0, 3.9, 0]}>
              <boxGeometry args={[13.74, 0.09, 0.24]} />
              <meshStandardMaterial
                color={lintelColor}
                metalness={isLight ? 0.3 : 0.85}
                roughness={isLight ? 0.2 : 0.25}
              />
            </mesh>
          </group>
        ))}

        {/* Twin Precision Blue/Cyan Floor Guide Tracks */}
        <mesh position={[-2.2, -1.18, -14]}>
          <boxGeometry args={[0.055, 0.025, 30]} />
          <meshStandardMaterial
            color={trackColor}
            emissive={trackColor}
            emissiveIntensity={isLight ? 0.65 : 0.9}
          />
        </mesh>
        <mesh position={[2.2, -1.18, -14]}>
          <boxGeometry args={[0.055, 0.025, 30]} />
          <meshStandardMaterial
            color={trackColor}
            emissive={trackColor}
            emissiveIntensity={isLight ? 0.65 : 0.9}
          />
        </mesh>
      </group>

      {/* Grand Ascending Framing Ribs Pos 2 -> Pos 3 */}
      <group>
        {level3GuideZ.map((z, idx) => (
          <group key={z} position={[-18, 12.2 + idx * 2.4, z]}>
            <mesh position={[-7.6, 0, 0]}>
              <boxGeometry args={[0.14, 7.4, 0.3]} />
              <meshStandardMaterial
                color={ribColor}
                metalness={isLight ? 0.25 : 0.8}
                roughness={isLight ? 0.2 : 0.3}
              />
            </mesh>
            <mesh position={[7.6, 0, 0]}>
              <boxGeometry args={[0.14, 7.4, 0.3]} />
              <meshStandardMaterial
                color={ribColor}
                metalness={isLight ? 0.25 : 0.8}
                roughness={isLight ? 0.2 : 0.3}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Luminous Dust / Light Motes */}
      <points ref={dustRef} key={theme}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isLight ? 0.095 : 0.08}
          vertexColors
          transparent
          opacity={isLight ? 0.55 : 0.6}
          sizeAttenuation
          depthWrite={false}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
