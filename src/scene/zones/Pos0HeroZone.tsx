import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Float } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'

export function Pos0HeroZone() {
  const rootGroupRef = useRef<THREE.Group>(null)
  const monolithRef = useRef<THREE.Group>(null)
  const crystalRef = useRef<THREE.Group>(null)
  const draftingRef = useRef<THREE.Group>(null)
  const riseRef = useRef(0)

  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'
  const { size } = useThree()

  // Position sculpture gracefully on the right half on desktop (matching reference),
  // and centered slightly higher on narrow mobile screens so text never overlaps.
  const isDesktop = size.width >= 900
  const anchorX = isDesktop ? 1.55 : 0
  const baseY = isDesktop ? 1.52 : 2.05
  const sculptureScale = isDesktop ? 0.92 : 0.68

  // Crisp diamond-square architectural drafting frame geometry
  const diamondLineGeo = useMemo(() => {
    const pts = [
      new THREE.Vector3(0, 2.35, 0),
      new THREE.Vector3(2.35, 0, 0),
      new THREE.Vector3(0, -2.35, 0),
      new THREE.Vector3(-2.35, 0, 0),
      new THREE.Vector3(0, 2.35, 0),
    ]
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [])

  const squareLineGeo = useMemo(() => {
    const s = 1.66
    const pts = [
      new THREE.Vector3(-s, s, 0),
      new THREE.Vector3(s, s, 0),
      new THREE.Vector3(s, -s, 0),
      new THREE.Vector3(-s, -s, 0),
      new THREE.Vector3(-s, s, 0),
    ]
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [])

  const crystalEdgesGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(0.86, 0.86, 0.86)
    const edges = new THREE.EdgesGeometry(box)
    box.dispose()
    return edges
  }, [])

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const elapsed = state.clock.getElapsedTime()

    // Smoothly lift centerpiece upward as visitor scrolls Pos 0 -> Pos 1
    const t = usePortfolioStore.getState().scrollProgress
    const distFromHero = Math.min(t, 1 - t)
    const departFactor = THREE.MathUtils.clamp((distFromHero - 0.01) / 0.11, 0, 1)
    riseRef.current = THREE.MathUtils.damp(
      riseRef.current,
      departFactor * 8.2,
      5.5,
      dt
    )

    if (rootGroupRef.current) {
      rootGroupRef.current.position.x = THREE.MathUtils.lerp(
        rootGroupRef.current.position.x,
        anchorX,
        Math.min(dt * 6, 0.2)
      )
      rootGroupRef.current.position.y = baseY + riseRef.current
    }

    if (monolithRef.current) {
      // Gentle architectural sway reacting to mouse pointer
      const targetRotY = -0.32 + state.pointer.x * 0.24 + Math.sin(elapsed * 0.35) * 0.06
      const targetRotX = 0.06 - state.pointer.y * 0.14
      monolithRef.current.rotation.y = THREE.MathUtils.lerp(
        monolithRef.current.rotation.y,
        targetRotY,
        Math.min(dt * 3.5, 0.12)
      )
      monolithRef.current.rotation.x = THREE.MathUtils.lerp(
        monolithRef.current.rotation.x,
        targetRotX,
        Math.min(dt * 3.5, 0.12)
      )
    }

    if (crystalRef.current) {
      crystalRef.current.rotation.y += dt * 0.38
      crystalRef.current.rotation.x = 0.58 + Math.sin(elapsed * 0.7) * 0.12
      crystalRef.current.position.y = Math.sin(elapsed * 1.4) * 0.06
    }

    if (draftingRef.current) {
      draftingRef.current.rotation.z = Math.sin(elapsed * 0.2) * 0.04
    }
  })

  // High-precision architectural studio PBR palette
  const porcelainColor = isLight ? '#F8FAFC' : '#1E293B'
  const satinSilverColor = isLight ? '#E2E8F0' : '#334155'
  const grooveColor = isLight ? '#475569' : '#0F172A'
  const cyanGlow = isLight ? '#67E8F9' : '#22D3EE'
  const draftingColor = isLight ? '#FFFFFF' : '#38BDF8'

  return (
    <group position={[0, 0, -6.8]}>
      {/* Soft architectural studio shadow directly on porcelain floor */}
      <ContactShadows
        position={[anchorX, -1.21, 0]}
        opacity={isLight ? 0.32 : 0.5}
        scale={9.5}
        blur={2.4}
        far={6.5}
        resolution={256}
        color={isLight ? '#64748B' : '#020617'}
      />

      <group ref={rootGroupRef} position={[anchorX, baseY, 0]} scale={sculptureScale}>
        {/* Local studio key & ice-crystal cavity lights */}
        <pointLight
          position={[0, 0, 0.15]}
          intensity={isLight ? 5.5 : 8}
          distance={6}
          color="#67E8F9"
        />
        <pointLight
          position={[-3.2, 3.4, 3.2]}
          intensity={isLight ? 14 : 10}
          distance={16}
          color="#FFFFFF"
        />

        <Float speed={1.25} rotationIntensity={0.08} floatIntensity={0.22}>
          {/* ARCHITECTURAL WHITE MONOLITH SCULPTURE */}
          <group ref={monolithRef} rotation={[0.06, -0.32, 0]}>
            {/* Top Vertical Monolith Pillar */}
            <group position={[0, 1.42, 0]}>
              <mesh>
                <boxGeometry args={[0.56, 1.32, 0.56]} />
                <meshStandardMaterial
                  color={porcelainColor}
                  roughness={0.22}
                  metalness={0.12}
                />
              </mesh>
              {/* Crisp stepped inner crown */}
              <mesh position={[0, 0.72, 0]}>
                <boxGeometry args={[0.38, 0.24, 0.38]} />
                <meshStandardMaterial
                  color={satinSilverColor}
                  roughness={0.25}
                  metalness={0.22}
                />
              </mesh>
              {/* Recessed slate architectural slit */}
              <mesh position={[0.14, 0.08, 0.27]}>
                <boxGeometry args={[0.06, 0.92, 0.04]} />
                <meshStandardMaterial
                  color={grooveColor}
                  roughness={0.35}
                  metalness={0.6}
                />
              </mesh>
              {/* Soft ice-cyan cavity glow strip under top pillar */}
              <mesh position={[0, -0.67, 0]}>
                <boxGeometry args={[0.42, 0.04, 0.42]} />
                <meshStandardMaterial
                  color={cyanGlow}
                  emissive={cyanGlow}
                  emissiveIntensity={1.6}
                />
              </mesh>
            </group>

            {/* Bottom Vertical Monolith Pillar */}
            <group position={[0, -1.42, 0]}>
              <mesh>
                <boxGeometry args={[0.56, 1.32, 0.56]} />
                <meshStandardMaterial
                  color={porcelainColor}
                  roughness={0.22}
                  metalness={0.12}
                />
              </mesh>
              <mesh position={[0, -0.72, 0]}>
                <boxGeometry args={[0.38, 0.24, 0.38]} />
                <meshStandardMaterial
                  color={satinSilverColor}
                  roughness={0.25}
                  metalness={0.22}
                />
              </mesh>
              <mesh position={[-0.14, -0.08, 0.27]}>
                <boxGeometry args={[0.06, 0.92, 0.04]} />
                <meshStandardMaterial
                  color={grooveColor}
                  roughness={0.35}
                  metalness={0.6}
                />
              </mesh>
              {/* Soft ice-cyan cavity glow strip atop bottom pillar */}
              <mesh position={[0, 0.67, 0]}>
                <boxGeometry args={[0.42, 0.04, 0.42]} />
                <meshStandardMaterial
                  color={cyanGlow}
                  emissive={cyanGlow}
                  emissiveIntensity={1.6}
                />
              </mesh>
            </group>

            {/* Left Cantilevered Architectural Bracket */}
            <group position={[-0.96, 0.05, 0.08]}>
              {/* Vertical shaft */}
              <mesh>
                <boxGeometry args={[0.42, 2.38, 0.44]} />
                <meshStandardMaterial
                  color={porcelainColor}
                  roughness={0.2}
                  metalness={0.14}
                />
              </mesh>
              {/* Recessed dark architectural channel */}
              <mesh position={[0.05, 0, 0.21]}>
                <boxGeometry args={[0.07, 1.85, 0.05]} />
                <meshStandardMaterial
                  color={grooveColor}
                  roughness={0.35}
                  metalness={0.65}
                />
              </mesh>
              {/* Inner cyan reflection strip */}
              <mesh position={[0.215, 0, 0]}>
                <boxGeometry args={[0.03, 1.45, 0.24]} />
                <meshStandardMaterial
                  color={cyanGlow}
                  emissive={cyanGlow}
                  emissiveIntensity={1.15}
                />
              </mesh>
              {/* Upper-left diagonal return arm toward top monolith */}
              <mesh position={[0.46, 1.18, -0.04]} rotation={[0, 0, 0.54]}>
                <boxGeometry args={[0.88, 0.34, 0.38]} />
                <meshStandardMaterial
                  color={satinSilverColor}
                  roughness={0.24}
                  metalness={0.2}
                />
              </mesh>
              {/* Lower-left twin horizontal precision collar flanges */}
              <mesh position={[0.28, -0.96, 0.14]}>
                <boxGeometry args={[0.86, 0.12, 0.56]} />
                <meshStandardMaterial
                  color={porcelainColor}
                  roughness={0.18}
                  metalness={0.18}
                />
              </mesh>
              <mesh position={[0.28, -1.16, 0.14]}>
                <boxGeometry args={[0.86, 0.12, 0.56]} />
                <meshStandardMaterial
                  color={satinSilverColor}
                  roughness={0.22}
                  metalness={0.22}
                />
              </mesh>
            </group>

            {/* Right Cantilevered Architectural Bracket (Symmetrically Inverted) */}
            <group position={[0.96, -0.05, -0.08]}>
              {/* Vertical shaft */}
              <mesh>
                <boxGeometry args={[0.42, 2.38, 0.44]} />
                <meshStandardMaterial
                  color={satinSilverColor}
                  roughness={0.22}
                  metalness={0.18}
                />
              </mesh>
              {/* Recessed dark architectural channel */}
              <mesh position={[-0.05, 0, 0.21]}>
                <boxGeometry args={[0.07, 1.85, 0.05]} />
                <meshStandardMaterial
                  color={grooveColor}
                  roughness={0.35}
                  metalness={0.65}
                />
              </mesh>
              {/* Inner cyan reflection strip */}
              <mesh position={[-0.215, 0, 0]}>
                <boxGeometry args={[0.03, 1.45, 0.24]} />
                <meshStandardMaterial
                  color={cyanGlow}
                  emissive={cyanGlow}
                  emissiveIntensity={1.15}
                />
              </mesh>
              {/* Lower-right diagonal return arm toward bottom monolith */}
              <mesh position={[-0.46, -1.18, 0.04]} rotation={[0, 0, 0.54]}>
                <boxGeometry args={[0.88, 0.34, 0.38]} />
                <meshStandardMaterial
                  color={porcelainColor}
                  roughness={0.22}
                  metalness={0.16}
                />
              </mesh>
              {/* Upper-right twin horizontal precision collar flanges */}
              <mesh position={[-0.28, 0.96, 0.14]}>
                <boxGeometry args={[0.86, 0.12, 0.56]} />
                <meshStandardMaterial
                  color={porcelainColor}
                  roughness={0.18}
                  metalness={0.18}
                />
              </mesh>
              <mesh position={[-0.28, 1.16, 0.14]}>
                <boxGeometry args={[0.86, 0.12, 0.56]} />
                <meshStandardMaterial
                  color={satinSilverColor}
                  roughness={0.22}
                  metalness={0.22}
                />
              </mesh>
            </group>

            {/* FLOATING ICE-CYAN REFRACTIVE CRYSTAL CUBE IN CENTER CAVITY */}
            <group ref={crystalRef}>
              <mesh>
                <boxGeometry args={[0.86, 0.86, 0.86]} />
                <meshPhysicalMaterial
                  color="#E0F7FF"
                  transmission={0.92}
                  ior={1.52}
                  thickness={1.5}
                  roughness={0.04}
                  metalness={0.05}
                  clearcoat={1}
                  clearcoatRoughness={0.02}
                  attenuationColor="#38BDF8"
                  attenuationDistance={1.6}
                  emissive="#38BDF8"
                  emissiveIntensity={isLight ? 0.22 : 0.35}
                />
              </mesh>
              {/* Crisp crystalline facet edges */}
              <lineSegments geometry={crystalEdgesGeo}>
                <lineBasicMaterial
                  color="#FFFFFF"
                  transparent
                  opacity={isLight ? 0.92 : 0.85}
                />
              </lineSegments>
              {/* Inner glowing ice prism core */}
              <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
                <octahedronGeometry args={[0.32, 0]} />
                <meshStandardMaterial
                  color="#E0F2FE"
                  emissive="#38BDF8"
                  emissiveIntensity={1.45}
                  transparent
                  opacity={0.78}
                />
              </mesh>
            </group>
          </group>

          {/* ULTRA-THIN ARCHITECTURAL DRAFTING RINGS & GEOMETRIC CROSSHAIRS */}
          <group ref={draftingRef}>
            {/* Horizontal outer drafting ellipse */}
            <mesh rotation={[Math.PI / 2 - 0.16, 0, 0]}>
              <torusGeometry args={[2.35, 0.0085, 12, 128]} />
              <meshBasicMaterial
                color={draftingColor}
                transparent
                opacity={isLight ? 0.82 : 0.45}
              />
            </mesh>
            {/* Horizontal inner drafting ellipse */}
            <mesh rotation={[Math.PI / 2 - 0.16, 0, 0]}>
              <torusGeometry args={[1.85, 0.007, 12, 128]} />
              <meshBasicMaterial
                color={draftingColor}
                transparent
                opacity={isLight ? 0.65 : 0.35}
              />
            </mesh>
            {/* Vertical circular drafting reticle */}
            <mesh>
              <torusGeometry args={[1.95, 0.007, 12, 128]} />
              <meshBasicMaterial
                color={draftingColor}
                transparent
                opacity={isLight ? 0.62 : 0.32}
              />
            </mesh>
            {/* Thin vertical axis hairline */}
            <mesh>
              <boxGeometry args={[0.008, 5.2, 0.008]} />
              <meshBasicMaterial
                color={draftingColor}
                transparent
                opacity={isLight ? 0.55 : 0.3}
              />
            </mesh>
            {/* Crisp diamond & square drafting frames behind monolith */}
            <group position={[0, 0, -0.45]}>
              <lineLoop geometry={diamondLineGeo}>
                <lineBasicMaterial
                  color={draftingColor}
                  transparent
                  opacity={isLight ? 0.55 : 0.28}
                />
              </lineLoop>
              <lineLoop geometry={squareLineGeo}>
                <lineBasicMaterial
                  color={draftingColor}
                  transparent
                  opacity={isLight ? 0.42 : 0.22}
                />
              </lineLoop>
            </group>
          </group>
        </Float>
      </group>
    </group>
  )
}
