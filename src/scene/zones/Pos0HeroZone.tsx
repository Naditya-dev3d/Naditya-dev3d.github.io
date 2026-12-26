import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'

// Custom GLSL Liquid-Gold & Molten-Copper Fresnel Vertex + Fragment Shader
const LIQUID_CORE_VERTEX = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 p = position;
    float wave1 = sin(p.x * 3.1 + uTime * 1.15) * cos(p.y * 2.9 - uTime * 0.9) * sin(p.z * 3.3 + uTime * 0.8);
    float wave2 = sin((p.x + p.y) * 5.2 - uTime * 1.6) * 0.35;
    float disp = (wave1 + wave2) * 0.14;
    vDisplacement = disp;

    vec3 displaced = position + normal * disp;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const LIQUID_CORE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uIsLight;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    // Rich gallery palette: Volcanic Espresso / Molten Copper / Burnished Champagne Gold / Emerald Glint
    vec3 deepCore = mix(vec3(0.08, 0.06, 0.05), vec3(0.14, 0.11, 0.09), uIsLight);
    vec3 moltenCopper = vec3(0.82, 0.37, 0.17);
    vec3 liquidGold = vec3(0.95, 0.76, 0.36);
    vec3 pearlSheen = vec3(1.0, 0.96, 0.88);
    vec3 jadeAccent = vec3(0.12, 0.42, 0.35);

    float ridge = smoothstep(-0.14, 0.16, vDisplacement);
    float shimmer = 0.5 + 0.5 * sin(uTime * 0.9 + vDisplacement * 14.0);

    vec3 col = mix(deepCore, moltenCopper, ridge * 0.78);
    col = mix(col, jadeAccent, (1.0 - ridge) * 0.22 * shimmer);
    col = mix(col, liquidGold, fresnel * 0.88);
    col += pearlSheen * pow(fresnel, 4.0) * 0.55;

    gl_FragColor = vec4(col, 1.0);
  }
`

export function Pos0HeroZone() {
  const rootGroupRef = useRef<THREE.Group>(null)
  const orreryRef = useRef<THREE.Group>(null)
  const ringOuterRef = useRef<THREE.Mesh>(null)
  const ringMidRef = useRef<THREE.Mesh>(null)
  const ringInnerRef = useRef<THREE.Mesh>(null)
  const satellitesRef = useRef<THREE.Group>(null)
  const riseRef = useRef(0)

  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'
  const { size } = useThree()

  const isDesktop = size.width >= 900
  const anchorX = isDesktop ? 1.65 : 0
  const baseY = isDesktop ? 1.55 : 2.1
  const sculptureScale = isDesktop ? 0.96 : 0.7

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: LIQUID_CORE_VERTEX,
        fragmentShader: LIQUID_CORE_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uIsLight: { value: isLight ? 1.0 : 0.0 },
        },
      }),
    []
  )

  // 12 Horological radial ticks around the outer machined gold ring
  const dialTicks = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        return {
          x: Math.cos(a) * 2.26,
          y: Math.sin(a) * 2.26,
          rotZ: a,
          major: i % 3 === 0,
        }
      }),
    []
  )

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const elapsed = state.clock.getElapsedTime()

    shaderMaterial.uniforms.uTime.value = elapsed
    shaderMaterial.uniforms.uIsLight.value = isLight ? 1.0 : 0.0

    // Lift sculpture gracefully upward as visitor departs Pos 0 -> Pos 1
    const t = usePortfolioStore.getState().scrollProgress
    const distFromHero = Math.min(t, 1 - t)
    const departFactor = THREE.MathUtils.clamp((distFromHero - 0.01) / 0.11, 0, 1)
    riseRef.current = THREE.MathUtils.damp(
      riseRef.current,
      departFactor * 9.0,
      5.2,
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

    if (orreryRef.current) {
      const targetRotY = -0.25 + state.pointer.x * 0.28
      const targetRotX = 0.08 - state.pointer.y * 0.18
      orreryRef.current.rotation.y = THREE.MathUtils.lerp(
        orreryRef.current.rotation.y,
        targetRotY,
        Math.min(dt * 3.5, 0.12)
      )
      orreryRef.current.rotation.x = THREE.MathUtils.lerp(
        orreryRef.current.rotation.x,
        targetRotX,
        Math.min(dt * 3.5, 0.12)
      )
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += dt * 0.12
      ringOuterRef.current.rotation.x = 0.32 + Math.sin(elapsed * 0.35) * 0.14
    }
    if (ringMidRef.current) {
      ringMidRef.current.rotation.y += dt * 0.28
      ringMidRef.current.rotation.x -= dt * 0.14
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z -= dt * 0.36
      ringInnerRef.current.rotation.y -= dt * 0.22
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y += dt * 0.24
      satellitesRef.current.rotation.z = Math.sin(elapsed * 0.4) * 0.18
    }
  })

  const brushedGold = isLight ? '#C49A45' : '#E8B959'
  const moltenCopper = isLight ? '#C85A2B' : '#E0723F'
  const ceramicAlabaster = isLight ? '#FAF6EE' : '#26201B'
  const jadeColor = isLight ? '#1E5B4C' : '#2D8A73'

  return (
    <group position={[0, 0, -6.8]}>
      <group ref={rootGroupRef} position={[anchorX, baseY, 0]} scale={sculptureScale}>
        {/* Warm Sculptural Studio Lights */}
        <pointLight
          position={[-3.0, 3.6, 3.2]}
          intensity={isLight ? 16 : 14}
          distance={18}
          color="#FFF3DC"
        />
        <pointLight
          position={[3.4, -1.6, 1.5]}
          intensity={isLight ? 12 : 14}
          distance={16}
          color="#E8B959"
        />
        <pointLight
          position={[0, 0, 0.5]}
          intensity={isLight ? 6 : 9}
          distance={10}
          color="#D96B38"
        />

        <Float speed={1.25} rotationIntensity={0.08} floatIntensity={0.24}>
          <group ref={orreryRef}>
            {/* CUSTOM GLSL LIQUID-GOLD & MOLTEN-COPPER MORPHING CORE */}
            <mesh material={shaderMaterial}>
              <icosahedronGeometry args={[0.96, 32]} />
            </mesh>

            {/* Delicate Wireframe Golden Cage Embracing the Liquid Core */}
            <mesh rotation={[0.4, 0.6, 0]}>
              <icosahedronGeometry args={[1.22, 1]} />
              <meshStandardMaterial
                color={brushedGold}
                emissive={brushedGold}
                emissiveIntensity={isLight ? 0.25 : 0.6}
                wireframe
                transparent
                opacity={isLight ? 0.52 : 0.45}
              />
            </mesh>

            {/* Inner Machined Copper Gimbal Ring */}
            <mesh ref={ringInnerRef} rotation={[1.1, 0.3, 0]}>
              <torusGeometry args={[1.56, 0.032, 20, 128]} />
              <meshStandardMaterial
                color={moltenCopper}
                metalness={0.88}
                roughness={0.18}
                emissive={moltenCopper}
                emissiveIntensity={isLight ? 0.14 : 0.32}
              />
            </mesh>

            {/* Middle Satin-Ceramic & Gold Architectural Band */}
            <mesh ref={ringMidRef} rotation={[0.6, 0.9, 0.2]}>
              <torusGeometry args={[1.92, 0.055, 22, 128]} />
              <meshStandardMaterial
                color={ceramicAlabaster}
                metalness={isLight ? 0.25 : 0.72}
                roughness={0.2}
              />
            </mesh>

            {/* Outer Horological Brushed-Gold Dial Ring with 12 Precision Ticks */}
            <group ref={ringOuterRef}>
              <mesh>
                <torusGeometry args={[2.32, 0.026, 20, 128]} />
                <meshStandardMaterial
                  color={brushedGold}
                  metalness={0.92}
                  roughness={0.16}
                  emissive={brushedGold}
                  emissiveIntensity={isLight ? 0.12 : 0.38}
                />
              </mesh>
              {dialTicks.map((tick, idx) => (
                <mesh
                  key={idx}
                  position={[tick.x, tick.y, 0]}
                  rotation={[0, 0, tick.rotZ]}
                >
                  <boxGeometry args={[tick.major ? 0.22 : 0.11, 0.022, 0.022]} />
                  <meshStandardMaterial
                    color={tick.major ? moltenCopper : brushedGold}
                    metalness={0.85}
                    roughness={0.2}
                  />
                </mesh>
              ))}
            </group>

            {/* Orbiting Kinetic Satellites (Copper, Jade, Pearl-Gold) */}
            <group ref={satellitesRef}>
              <mesh position={[2.68, 0.45, 0.35]}>
                <sphereGeometry args={[0.16, 28, 28]} />
                <meshStandardMaterial
                  color={moltenCopper}
                  metalness={0.85}
                  roughness={0.16}
                />
              </mesh>
              <mesh position={[-2.52, -0.58, -0.4]}>
                <octahedronGeometry args={[0.18, 0]} />
                <meshStandardMaterial
                  color={jadeColor}
                  metalness={0.5}
                  roughness={0.18}
                  emissive={jadeColor}
                  emissiveIntensity={0.28}
                />
              </mesh>
              <mesh position={[0.55, 2.55, -0.45]}>
                <sphereGeometry args={[0.11, 24, 24]} />
                <meshStandardMaterial
                  color={brushedGold}
                  metalness={0.92}
                  roughness={0.12}
                />
              </mesh>
            </group>
          </group>
        </Float>
      </group>
    </group>
  )
}
