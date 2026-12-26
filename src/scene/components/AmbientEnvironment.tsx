import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Grid } from '@react-three/drei'
import * as THREE from 'three'

export function AmbientEnvironment() {
  const dustRef = useRef<THREE.Points>(null)

  // Memoized architectural dust motes across the entire multi-level spatial corridor
  const { positions, colors } = useMemo(() => {
    const count = 900
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const platinum = new THREE.Color('#C8D0DC')
    const champagne = new THREE.Color('#D4AF37')
    const slate = new THREE.Color('#64748B')

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453
      const s2 = Math.sin(i * 78.233) * 43758.5453
      const s3 = Math.sin(i * 45.164) * 43758.5453
      const r1 = s1 - Math.floor(s1)
      const r2 = s2 - Math.floor(s2)
      const r3 = s3 - Math.floor(s3)

      pos[i * 3] = -46 + r1 * 76
      pos[i * 3 + 1] = -2 + r2 * 34
      pos[i * 3 + 2] = 14 - r3 * 142

      const pick = i % 5 === 0 ? champagne : i % 2 === 0 ? platinum : slate
      col[i * 3] = pick.r
      col[i * 3 + 1] = pick.g
      col[i * 3 + 2] = pick.b
    }

    return { positions: pos, colors: col }
  }, [])

  // Straight architectural colonnade ribs guiding Pos 0 -> Pos 1
  const corridorZOffsets = useMemo(() => [-4, -10, -16, -22], [])

  // Ascending architectural monolith ribs guiding Pos 2 -> Pos 3
  const level3GuideZ = useMemo(() => [-62, -68, -74], [])

  useFrame((_, delta) => {
    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.004
    }
  })

  return (
    <group>
      {/* Level 1 Floor Grid — Pos 0 Entrance & Pos 1 Straight Stage */}
      <Grid
        position={[0, -1.2, -16]}
        args={[54, 68]}
        cellSize={2}
        cellThickness={0.5}
        cellColor="#1E2430"
        sectionSize={8}
        sectionThickness={0.9}
        sectionColor="#334155"
        fadeDistance={52}
        fadeStrength={1.6}
      />

      {/* Level 2 Floor Grid — Pos 2 Interactive 3D Junction & Dual Branches */}
      <Grid
        position={[-18, 6.6, -60]}
        args={[68, 42]}
        cellSize={2}
        cellThickness={0.5}
        cellColor="#1E2430"
        sectionSize={8}
        sectionThickness={0.9}
        sectionColor="#3B4252"
        fadeDistance={48}
        fadeStrength={1.5}
      />

      {/* Level 3 Floor Grid — Pos 3 Spatial Web Atrium */}
      <Grid
        position={[-18, 15.0, -88]}
        args={[74, 44]}
        cellSize={2}
        cellThickness={0.5}
        cellColor="#1E2430"
        sectionSize={8}
        sectionThickness={0.9}
        sectionColor="#3B4252"
        fadeDistance={48}
        fadeStrength={1.5}
      />

      {/* Pos 4 Mezzanine Grid — Ruang About */}
      <Grid
        position={[-18, 4.6, -114]}
        args={[36, 30]}
        cellSize={2}
        cellThickness={0.5}
        cellColor="#1E2430"
        sectionSize={6}
        sectionThickness={0.9}
        sectionColor="#334155"
        fadeDistance={36}
        fadeStrength={1.6}
      />

      {/* Pos 5 Wing Grid — 180° Tech Stack & Freelance Offer */}
      <Grid
        position={[16, 2.2, -90]}
        args={[34, 34]}
        cellSize={2}
        cellThickness={0.5}
        cellColor="#1E2430"
        sectionSize={6}
        sectionThickness={0.9}
        sectionColor="#475569"
        fadeDistance={36}
        fadeStrength={1.6}
      />

      {/* Pos 0 -> Pos 1 Straight Architectural Colonnade & Floor Guide Rails */}
      <group>
        {corridorZOffsets.map((z) => (
          <group key={z} position={[0, 1.6, z]}>
            {/* Left & right monolithic architectural ribs */}
            <mesh position={[-4.6, 0, 0]}>
              <boxGeometry args={[0.08, 5.6, 0.22]} />
              <meshStandardMaterial color="#181D27" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[4.6, 0, 0]}>
              <boxGeometry args={[0.08, 5.6, 0.22]} />
              <meshStandardMaterial color="#181D27" metalness={0.8} roughness={0.3} />
            </mesh>
            {/* Overhead lintel bar */}
            <mesh position={[0, 2.8, 0]}>
              <boxGeometry args={[9.28, 0.06, 0.16]} />
              <meshStandardMaterial color="#242B38" metalness={0.85} roughness={0.25} />
            </mesh>
          </group>
        ))}

        {/* Twin floor precision tracks from Pos 0 to Pos 1 */}
        <mesh position={[-1.8, -1.18, -14]}>
          <boxGeometry args={[0.04, 0.02, 28]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#D4AF37"
            emissiveIntensity={0.45}
          />
        </mesh>
        <mesh position={[1.8, -1.18, -14]}>
          <boxGeometry args={[0.04, 0.02, 28]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#D4AF37"
            emissiveIntensity={0.45}
          />
        </mesh>
      </group>

      {/* Ascending Architectural Framing Ribs from Pos 2 -> Pos 3 */}
      <group>
        {level3GuideZ.map((z, idx) => (
          <group key={z} position={[-18, 11.2 + idx * 2.4, z]}>
            <mesh position={[-5.4, 0, 0]}>
              <boxGeometry args={[0.09, 5.2, 0.2]} />
              <meshStandardMaterial color="#1A202C" metalness={0.8} roughness={0.32} />
            </mesh>
            <mesh position={[5.4, 0, 0]}>
              <boxGeometry args={[0.09, 5.2, 0.2]} />
              <meshStandardMaterial color="#1A202C" metalness={0.8} roughness={0.32} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Atmospheric Spatial Dust Motes */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          vertexColors
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
